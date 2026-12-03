-- Lyskalenderen: sletting av enkeltønsker 31. januar 2027, med tall tatt vare på først.
-- UTKAST. IKKE KJØRT. Ligger med vilje i supabase/jobber/ og ikke i supabase/migrations/.
-- Skal ikke kjøres før Geir har sagt ja til akkurat denne filen, og ikke før 31. januar 2027.
-- Bakgrunn: Ingrids personvernvurdering 2.12.2026, Geirs svar 3.12.2026. Skjemateksten lover sletting 31.1.2027.
--
-- Skjemaet stenger seg selv ved midnatt (norsk tid) mellom 30. og 31. januar 2027: jul_send_onske i
-- 20261203_jul_onsker_barn_faste_valg.sql avviser nye ønsker fra da, og siden skjuler skjemaet. Jobben
-- under låser i tillegg tabellen mens den teller og sletter, så ingen ønsker kan komme mellom telling og sletting.
-- Forutsetter at migrasjonen 20261203_jul_onsker_barn_faste_valg.sql er kjørt først.
--
-- Rekkefølge når Geir har sagt ja:
--   1. Kjør TRINN 1 alene og les tallene (bare telling, endrer ingenting).
--   2. Kjør TRINN 2 og 3 sammen. Sperren i trinn 3 stopper kjøringen før 31. januar 2027.
--   3. Kjør TRINN 4 og se at jul_onsker er tom og at jul_onsker_tall har radene.
--
-- Fast valg for 1-6 og 7-14 telles bare når for_meg er ett av de fire faste valgene. Alt annet blir «annet»,
-- slik at fri tekst fra barn (som kan ha kommet før regelen kom på serveren) aldri tas vare på som tall.

-- TRINN 1: tell per aldersgruppe, og per fast valg for 1-6 og 7-14. Leser ingen fri tekst.
select aldersgruppe,
       case when aldersgruppe in ('1-6', '7-14') then
         case when for_meg in ('Mer tid sammen', 'Noen å leke med', 'Ro hjemme', 'At noen har det bedre')
              then for_meg else 'annet' end
       end as fast_valg,
       count(*) as antall
from public.jul_onsker
group by 1, 2
order by 1, 2;

-- TRINN 2: tabell for tallene (bare tall, ingen tekst fra voksne eller barn)
create table if not exists public.jul_onsker_tall (
  id bigint generated always as identity primary key,
  aldersgruppe text not null,
  fast_valg text,
  antall integer not null check (antall >= 0),
  tatt_vare_paa timestamptz not null default now()
);
alter table public.jul_onsker_tall enable row level security;
revoke all on public.jul_onsker_tall from anon, authenticated;

-- TRINN 3: ta vare på tallene og slett enkeltønskene, i én transaksjon med tabellen låst
begin;

do $$
begin
  if now() < timestamptz '2027-01-31 00:00:00+01' then
    raise exception 'For tidlig: ønskene skal slettes 31. januar 2027 eller senere.';
  end if;
end $$;

-- Ingen nye ønsker kan settes inn før transaksjonen er ferdig (lesing er fortsatt mulig)
lock table public.jul_onsker in exclusive mode;

insert into public.jul_onsker_tall(aldersgruppe, fast_valg, antall)
select aldersgruppe,
       case when aldersgruppe in ('1-6', '7-14') then
         case when for_meg in ('Mer tid sammen', 'Noen å leke med', 'Ro hjemme', 'At noen har det bedre')
              then for_meg else 'annet' end
       end,
       count(*)
from public.jul_onsker
group by 1, 2;

-- Sikkerhet: stopp hvis tallene ikke går opp mot antall rader som slettes
do $$
declare v_rader bigint; v_tall bigint;
begin
  select count(*) into v_rader from public.jul_onsker;
  select coalesce(sum(antall), 0) into v_tall from public.jul_onsker_tall
   where tatt_vare_paa >= now() - interval '1 hour';
  if v_rader <> v_tall then
    raise exception 'Tallene stemmer ikke (% rader, % telt). Ingenting slettet.', v_rader, v_tall;
  end if;
end $$;

delete from public.jul_onsker;

commit;

-- TRINN 4: kontroll
select (select count(*) from public.jul_onsker) as igjen_i_jul_onsker,
       (select coalesce(sum(antall), 0) from public.jul_onsker_tall) as tall_tatt_vare_paa;
