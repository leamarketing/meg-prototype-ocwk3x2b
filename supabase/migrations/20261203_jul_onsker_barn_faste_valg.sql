-- Lyskalenderen: ønskeskjemaet tar ikke imot fri tekst fra aldersgruppene 1-6 og 7-14.
-- KJØRT på me-voteapp 3.12.2026 av Lyse etter Geirs ja, bekreftet av Sigurd 4.12.2026 (lesing av funksjonsdefinisjonen). Ikke kjør på nytt.
-- Bakgrunn: Ingrids personvernvurdering 2.12.2026 og Geirs svar 3.12.2026 («Ja, rett det»).
-- Skjemaet skjuler fri tekst for barn, men det er ikke nok alene: serveren må avvise det også,
-- siden funksjonen kan kalles direkte. De fire valgene må være de samme som i lyskalender/index.html (FASTE_VALG).
-- Ingen rader endres eller slettes av denne filen. Bare funksjonen byttes ut (create or replace).

create or replace function public.jul_send_onske(p_alder text, p_for_meg text, p_for_andre text, p_samtykke boolean)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  v_meg text := nullif(trim(left(p_for_meg, 500)), '');
  v_andre text := nullif(trim(left(p_for_andre, 500)), '');
begin
  -- Skjemaet stenger ved midnatt norsk tid mellom 30. og 31. januar 2027, før enkeltønskene slettes (jobber/20270131_slett_jul_onsker.sql)
  if now() >= timestamptz '2027-01-31 00:00:00+01' then raise exception 'skjemaet er stengt'; end if;
  if coalesce(p_samtykke, false) = false then raise exception 'samtykke mangler'; end if;
  if v_meg is null and v_andre is null then raise exception 'tomt'; end if;
  if p_alder in ('1-6', '7-14') then
    -- Barn: bare faste valg i "for meg", ingen fri tekst og ingenting i "for andre"
    if v_andre is not null
       or v_meg is null
       or v_meg not in ('Mer tid sammen', 'Noen å leke med', 'Ro hjemme', 'At noen har det bedre') then
      raise exception 'fri tekst er ikke tillatt for denne aldersgruppen';
    end if;
  end if;
  insert into public.jul_onsker(aldersgruppe, for_meg, for_andre, samtykke)
  values (p_alder, v_meg, v_andre, true);
  return true;
end $$;

-- Rettighetene er uendret fra 20261122_julekalender.sql, gjentatt her så filen står for seg selv
revoke all on function public.jul_send_onske(text, text, text, boolean) from public;
grant execute on function public.jul_send_onske(text, text, text, boolean) to anon, authenticated;
