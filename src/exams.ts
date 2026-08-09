/**
 * KONFIGURACJA EGZAMINÓW
 * ----------------------
 * Aby dodać kolejny kazus, dopisz nowy obiekt do tablicy EXAMS:
 *  - categoryId: "kpk" (60 min, jedno wspólne okno odpowiedzi)
 *                lub "spadkowe" (45 min, osobne okno pod każdym pytaniem)
 *  - format musi odpowiadać kategorii: "single" dla kpk, "multi" dla spadkowe
 *  - durationMin: czas w minutach
 *  - questions: dla "single" zwykła lista numerowana (label: "1", "2", ...),
 *               dla "multi" etykiety jak na egzaminie, np. "I.A", "II.C"
 *               (rzymska część etykiety tworzy nagłówek sekcji).
 */

export type ExamFormat = "single" | "multi";

export interface ExamQuestion {
  label: string;
  text: string;
}

export interface ExamDef {
  id: string;
  categoryId: string;
  title: string;
  durationMin: number;
  format: ExamFormat;
  kazus: string;
  instruction: string;
  questions: ExamQuestion[];
}

export interface CategoryDef {
  id: string;
  name: string;
  description: string;
  durationMin: number;
  format: ExamFormat;
}

export const CATEGORIES: CategoryDef[] = [
  {
    id: "kpk",
    name: "Postępowanie karne (KPK)",
    description: "Egzamin: 60 minut, jedna wspólna odpowiedź na wszystkie pytania",
    durationMin: 60,
    format: "single",
  },
  {
    id: "spadkowe",
    name: "Prawo spadkowe",
    description: "Egzamin: 45 minut, osobne pole odpowiedzi pod każdym pytaniem",
    durationMin: 45,
    format: "multi",
  },
];

export const EXAMS: ExamDef[] = [
  {
    id: "kpk-nowakowski",
    categoryId: "kpk",
    title: "Kazus — art. 178 § 2 kk",
    durationMin: 60,
    format: "single",
    kazus:
      "Bartosz Nowakowski prowadził samochód osobowy, w którym zajmowała miejsce jego teściowa, Jolanta Wawrzyniakowska. Starsza pani była mocno spóźniona do fryzjera, w związku z czym popędzała zięcia, który, zestresowany, wjechał kierowanym przez siebie samochodem w słup telegraficzny. W wyniku wypadku Jolanta Wawrzyniakowska zmarła. Czyn ten został zakwalifikowany jako przestępstwo z art. 178 § 2 kk.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, pamiętając, że przy każdej odpowiedzi należy podać uzasadnienie i podstawę prawną:",
    questions: [
      { label: "1", text: "W jakiej formie będzie prowadzone postępowanie przygotowawcze tej sprawie?" },
      { label: "2", text: "Czy w tej sprawie potrzebne jest złożenie wniosku o ściganie?" },
      { label: "3", text: "Czy Bartosz Nowakowski może jako podejrzany odmówić złożenia wyjaśnień w tej sprawie?" },
      {
        label: "4",
        text: "Bartosz Nowakowski został w tej sprawie tymczasowo aresztowany w postępowaniu przygotowawczym. Złożył zażalenie na to postanowienie. Kto je rozpozna?",
      },
      { label: "5", text: "Jaki sąd jest właściwy do rozpoznania tej sprawy w pierwszej instancji?" },
      {
        label: "6",
        text: "Jolanta Wawrzyniakowska miała dwanaścioro pełnoletnich dzieci. Czy sąd może ograniczyć udział oskarżycieli posiłkowych do trzech osób w sytuacji, kiedy wszystkie dzieci chcą być oskarżycielami posiłkowymi?",
      },
      {
        label: "7",
        text: "Jeśli w trakcie rozprawy okaże się, że oskarżony celowo wjechał w drzewo, żeby zabić teściową, czy będzie możliwa na etapie postępowania sądowego zmiana kwalifikacji prawnej na art. 148 § 1 kk? Jeśli nie, dlaczego? Jeśli tak, pod jakimi warunkami?",
      },
      {
        label: "8",
        text: "Czy Aneta Nowakowska, córka Jolanty Wawrzyniakowskiej i żona Bartosza Nowakowskiego, może odmówić zeznań przeciwko Bartoszowi Nowakowskiemu jako oskarżonemu w tej sprawie? Jeśli tak, pod jakimi warunkami?",
      },
      { label: "9", text: "Czy sąd może w tej sprawie wydać wyrok nakazowy?" },
      {
        label: "10",
        text: "Sąd I instancji uniewinnił oskarżonego. Apelację na niekorzyść oskarżonego wniósł tylko prokurator. Jakie mogą być rozstrzygnięcia sądu odwoławczego?",
      },
    ],
  },
  {
    id: "kpk-faworcik",
    categoryId: "kpk",
    title: "Kazus — art. 207 § 1 kk (znęcanie się nad osobą najbliższą)",
    durationMin: 60,
    format: "single",
    kazus:
      "Prokuratura Rejonowa Warszawa – Mokotów prowadzi postępowanie przygotowawcze przeciwko Włodzimierzowi Faworcikowi (ma 42 lata, jest policjantem KRP Warszawa VI) podejrzanemu o fizyczne znęcanie się nad żoną, Anną Faworcik (ma 38 lat, jest strażniczką miejską), połączone z naruszeniem czynności jej prawej ręki w postaci złamania, co spowodowało uszczerbek na jej zdrowiu trwający dłużej niż 7 dni (art. 207 § 1 kk w zb. z art. 157 § 1 kk w zw. z art. 11 § 1 kk). Wobec podejrzanego zastosowany został przez prokuratora na 3 miesiące środek zapobiegawczy w postaci nakazu opuszczenia lokalu mieszkalnego zajmowanego wspólnie z pokrzywdzoną oraz zakaz zbliżania się do niej na odległość mniejszą niż 100 metrów, ponieważ przy zatrzymaniu podejrzany w obecności policjantów groził żonie pozbawieniem jej życia w zemście za to, że zawiadomiła o przestępstwie organy ścigania.",
    instruction:
      "Proszę udzielić odpowiedzi na poniższe pytania, przy każdej odpowiedzi podając podstawę prawną i uzasadnienie:",
    questions: [
      { label: "1", text: "W jakiej formie będzie prowadzone postępowanie przygotowawcze w tej sprawie?" },
      {
        label: "2",
        text: "Czy pokrzywdzona, która złożyła już zeznania w postępowaniu przygotowawczym, będzie mogła odmówić ich złożenia w każdym momencie postępowania sądowego? Czy zeznań będzie mogła odmówić jej matka?",
      },
      {
        label: "3",
        text: "Czy prokurator ma prawo odmówić podejrzanemu zapoznania się z aktami postępowania przygotowawczego przed końcowym zaznajomieniem? Czy na taką decyzję przysługuje podejrzanemu zażalenie? Jeśli tak, do kogo?",
      },
      {
        label: "4",
        text: "Czy prokurator może przedłużyć środek zapobiegawczy w postaci nakazu opuszczenia lokalu mieszkalnego na kolejne 3 miesiące?",
      },
      { label: "5", text: "Jaki sąd będzie właściwy rzeczowo do rozpoznania tej sprawy?" },
      { label: "6", text: "Czy obecność oskarżonego na rozprawie będzie obowiązkowa?" },
      { label: "7", text: "Czy w tej sprawie sąd będzie mógł wydać wyrok nakazowy?" },
      { label: "8", text: "Czy podejrzany może odmówić składania wyjaśnień w postępowaniu przygotowawczym?" },
      {
        label: "9",
        text: "Czy pokrzywdzona może ustanowić pełnomocnika procesowego w tej sprawie? Czy może nim być radca prawny?",
      },
      {
        label: "10",
        text: "Do którego momentu pokrzywdzona może złożyć wniosek o orzeczenie obowiązku naprawienia szkody lub zadośćuczynienia za doznane obrażenia?",
      },
    ],
  },
  {
    id: "kpk-nowak-wypadek",
    categoryId: "kpk",
    title: "Kazus — art. 177 § 2 kk (wypadek drogowy ze skutkiem śmiertelnym)",
    durationMin: 60,
    format: "single",
    kazus:
      "Tadeuszowi Nowakowi został postawiony przez Policję zarzut popełnienia przestępstwa z art. 177 § 2 kk (wypadek drogowy ze skutkiem śmiertelnym). W wyniku wypadku śmierć poniosła pasażerka pojazdu, Maria Dobrowolska, teściowa podejrzanego. Oględzin zewnętrznych zwłok dokonała Policja pod kierunkiem prokuratora na miejscu wypadku, bezpośrednio po jego zaistnieniu, przed wydaniem postanowienia o wszczęciu postępowania.",
    instruction:
      "Proszę udzielić odpowiedzi na poniższe pytania, każdą odpowiedź uzasadniając i podając podstawy prawne.",
    questions: [
      {
        label: "1",
        text: "Czy w tej sprawie potrzebny jest wniosek o ściganie? Jeśli tak, kto go może złożyć i do którego momentu?",
      },
      {
        label: "2",
        text: "Czy Aleksander Dobrowolski, syn Marii Dobrowolskiej, może w tej sprawie wykonywać prawa pokrzywdzonej Marii Dobrowolskiej na etapie postępowania przygotowawczego i sądowego?",
      },
      { label: "3", text: "Czy Policja mogła przedstawić zarzut Tadeuszowi Nowakowi?" },
      {
        label: "4",
        text: "Czy oględzin zewnętrznych zwłok można było dokonać przed wydaniem postanowienia o wszczęciu postępowania w tej sprawie?",
      },
      { label: "5", text: "Jakiego rzędu sąd będzie właściwy do rozpoznania tej sprawy?" },
      {
        label: "6",
        text: "Czy obecność oskarżyciela publicznego i oskarżonego na rozprawie jest w tej sprawie obligatoryjna?",
      },
      { label: "7", text: "Czy w rozpoznaniu tej sprawy mogą wziąć udział ławnicy?" },
      {
        label: "8",
        text: "Czy Aleksander Dobrowolski może wystąpić w tej sprawie jako oskarżyciel posiłkowy? Do którego momentu może złożyć stosowne oświadczenie?",
      },
      {
        label: "9",
        text: "Czy w czasie otwarcia i oględzin wewnętrznych zwłok Marii Dobrowolskiej (sekcji zwłok) musiałby być obecny prokurator lub Policja?",
      },
      {
        label: "10",
        text: "Czy podejrzany Tadeusz Nowak może odmówić składania wyjaśnień w tej sprawie?",
      },
    ],
  },
  {
    id: "kpk-tadeuszewski",
    categoryId: "kpk",
    title: "Kazus — groźba karalna (art. 190 § 1 kk)",
    durationMin: 60,
    format: "single",
    kazus:
      "Tomasz Tadeuszewski w zaciekłej kłótni powiedział do Jana Jankowskiego „zabiję cię, wytnę ci serce i wepchnę ci je do gardła”. Jan Jankowski przestraszył się tej groźby, bo dobrze znał wybuchowy charakter kolegi. Świadkiem tego zdarzenia był Zenon Zybertowicz, jeden z przyjaciół Jana (który nie jest z nim ani spokrewniony, ani spowinowacony, jest natomiast byłym teściem Tomasza Tadeuszewskiego: córka Zenona Zybertowicza jest rozwiedziona z Tomaszem Tadeuszewskim). Zenon Zybertowicz na piśmie poinformował prokuraturę o zdarzeniu, oświadczając, że chyba powinna się ona czymś takim zająć.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, biorąc pod uwagę przedstawiony stan faktyczny i pamiętając o tym, że każda odpowiedź powinna być uzasadniona oraz że przy każdej odpowiedzi należy podać właściwą podstawę prawną.",
    questions: [
      {
        label: "1",
        text: "Jakie decyzje procesowe może podjąć prokurator, jeśli Jan Jankowski nie złoży wniosku o ściganie w sprawie o groźbę?",
      },
      {
        label: "2",
        text: "Czy Tomasz Tadeuszewski w fazie postępowania przygotowawczego in personam może odmówić składania wyjaśnień?",
      },
      {
        label: "3",
        text: "Czy w tej samej fazie Tomasz Tadeuszewski może ustanowić radcę Prokuratorii Generalnej Rzeczypospolitej Polskiej – Tymoteusza Zbroińskiego – swoim obrońcą?",
      },
      {
        label: "4",
        text: "Czy w tej sprawie po wpłynięciu aktu oskarżenia sąd może wydać wyrok nakazowy?",
      },
      {
        label: "5",
        text: "Czy Zenon Zybertowicz może uchylić się od złożenia zeznań w postępowaniu przeciwko Tomaszowi Tadeuszewskiemu?",
      },
      {
        label: "6",
        text: "Czy udział oskarżyciela publicznego w rozprawie przed sądem I instancji jest w tej sprawie obowiązkowy?",
      },
      {
        label: "7",
        text: "Jeśli sąd skaże Tomasza Tadeuszewskiego za groźbę wobec Jana Jankowskiego, co – krok po kroku – musi zrobić oskarżony, żeby wnieść apelację od wyroku? Czy może ją wnieść samodzielnie, czy musi skorzystać z pomocy obrońcy?",
      },
      { label: "8", text: "W jakiej formie powinno być prowadzone postępowanie przygotowawcze w tej sprawie?" },
      {
        label: "9",
        text: "Jeżeli prokurator odmówi wszczęcia dochodzenia w tej sprawie, czy Janowi Jankowskiemu przysługuje środek zaskarżenia na tę decyzję?",
      },
      {
        label: "10",
        text: "Czy Jan Jankowski może cofnąć złożony wniosek o ściganie? Jeśli tak, do którego momentu?",
      },
    ],
  },
  {
    id: "kpk-bulanski",
    categoryId: "kpk",
    title: "Kazus — art. 137 § 1 kk (znieważenie flagi państwowej)",
    durationMin: 60,
    format: "single",
    kazus:
      "Karol Bułański przed Pałacem Kultury w Warszawie około godziny 13-stej 1-go września 2025 roku spalił polską flagę narodową, o czym natychmiast zbulwersowani obywatele powiadomili Policję. Czyn ten został zakwalifikowany jako występek z art. 137 § 1 kk.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, przy każdej odpowiedzi podając podstawę prawną i uzasadnienie.",
    questions: [
      { label: "1", text: "W jakiej formie będzie prowadzone postępowanie przygotowawcze?" },
      {
        label: "2",
        text: "Czy Karol Bułański ma obowiązek stawić się na przesłuchanie w charakterze podejrzanego w postępowaniu przygotowawczym?",
      },
      {
        label: "3",
        text: "Karol Bułański nie ma w Polsce stałego miejsca pobytu. Czy jest to w tej sprawie wystarczająca przesłanka do zastosowania wobec niego tymczasowego aresztowania? Czy jest to przesłanka do zastosowania poręczenia majątkowego? Jeśli tak, jaki organ zastosuje w postępowaniu przygotowawczym te środki zapobiegawcze?",
      },
      { label: "4", text: "Czy obecność Karola Bułańskiego na rozprawie jest lub może być obowiązkowa?" },
      { label: "5", text: "Czy obecność oskarżyciela publicznego na rozprawie w tej sprawie jest obowiązkowa?" },
      {
        label: "6",
        text: "Do którego momentu oskarżony Karol Bułański będzie mógł wnosić o konsensualne zakończenie postępowania?",
      },
      {
        label: "7",
        text: "Jeśli w tej sprawie sąd I instancji wyda wyrok uniewinniający, w związku z czym oskarżyciel publiczny wniesie apelację na niekorzyść oskarżonego, to jakie mogą być rozstrzygnięcia sądu odwoławczego?",
      },
      { label: "8", text: "Czy w tej sprawie sąd będzie mógł wydać wyrok nakazowy?" },
      {
        label: "9",
        text: "Czy podejrzany Karol Bułański może odmówić składania wyjaśnień? Czy może złożyć wyjaśnienia na piśmie?",
      },
      { label: "10", text: "Czy w tej sprawie możliwe jest warunkowe umorzenie postępowania?" },
    ],
  },
  {
    id: "kpk-jabczynski-akt",
    categoryId: "kpk",
    title: "Kazus — art. 156 § 1 pkt 1 kk (akt oskarżenia)",
    durationMin: 60,
    format: "single",
    kazus:
      "Po przeprowadzeniu postępowania przygotowawczego Prokuratura Rejonowa Warszawa Śródmieście skierowała do sądu akt oskarżenia przeciwko Maciejowi Jabłczyńskiemu (lat 20), oskarżonemu o spowodowanie ciężkiego uszczerbku na zdrowiu (art. 156 § 1 pkt 1 kk) na szkodę Mateusza Zbroińskiego (lat 20).",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, przy każdej odpowiedzi podając podstawę prawną i uzasadnienie:",
    questions: [
      { label: "1", text: "Jaki sąd jest właściwy rzeczowo?" },
      { label: "2", text: "Czy obecność Macieja Jabłczyńskiego na rozprawie jest obowiązkowa?" },
      {
        label: "3",
        text: "Co może zrobić sąd, jeżeli dopiero w toku rozprawy stwierdzi, że prokurator w postępowaniu przygotowawczym nie przeprowadził wszystkich potrzebnych do rozstrzygnięcia dowodów, a usunięcie tych braków na rozprawie uniemożliwiałoby zakończenie postępowania sądowego w rozsądnym terminie?",
      },
      {
        label: "4",
        text: "Co powinien zrobić sąd, jeśli nie jest w stanie ustalić aktualnego miejsca pobytu pokrzywdzonego, zatem nie można doręczyć mu wezwania na rozprawę w celu przesłuchania?",
      },
      {
        label: "5",
        text: "Oskarżony, który jest tymczasowo aresztowany z uwagi na obawę matactwa, złożył zażalenie na przedłużenie środka zapobiegawczego przez sąd właściwy do rozpoznania sprawy. Kto je rozpozna?",
      },
      {
        label: "6",
        text: "Jeśli oskarżony złożył wniosek dowodowy, który sąd oddalił, czy komuś służy zażalenie na to postanowienie sądu?",
      },
      {
        label: "7",
        text: "Co powinien zrobić sąd, jeśli na podstawie przeprowadzonych dowodów stwierdzi, że czyn należy zakwalifikować jako usiłowanie zabójstwa (art. 13 § 1 kk w zw. z art. 148 § 1 kk)?",
      },
      {
        label: "8",
        text: "Czy oskarżony Maciej Jabłczyński musi mieć obrońcę na etapie postępowania sądowego? Czy udział obrońcy w rozprawie głównej jest obowiązkowy?",
      },
      { label: "9", text: "Czy w rozpoznaniu tej sprawy wezmą udział ławnicy?" },
      {
        label: "10",
        text: "Czy pokrzywdzony Mateusz Zbroiński może wystąpić w tej sprawie jako oskarżyciel posiłkowy? Do którego momentu może złożyć stosowne oświadczenie?",
      },
    ],
  },
  {
    id: "kpk-jabczynski-nieletni",
    categoryId: "kpk",
    title: "Kazus — art. 156 § 1 pkt 1 kk (nieletni sprawca i pokrzywdzony)",
    durationMin: 60,
    format: "single",
    kazus:
      "Prokuratura Rejonowa Warszawa Śródmieście prowadzi postępowanie w sprawie o spowodowanie ciężkiego uszczerbku na zdrowiu (art. 156 § 1 pkt 1 kk) na szkodę Mateusza Zbroińskiego (lat 17), którego sprawcą – jak ustalono – jest Maciej Jabłczyński (lat 17), najbliższy przyjaciel Mateusza Zbroińskiego. Na skutek przestępstwa będącego przedmiotem postępowania Mateusz Zbroiński stracił słuch.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, przy każdej odpowiedzi podając podstawę prawną i uzasadnienie:",
    questions: [
      { label: "1", text: "Czy Policja jest uprawniona do przedstawienia zarzutu Maciejowi Jabłczyńskiemu?" },
      {
        label: "2",
        text: "Czy na etapie postępowania przygotowawczego podejrzany musi mieć obrońcę (należy przyjąć, że stan zdrowia podejrzanego jest bardzo dobry)?",
      },
      {
        label: "3",
        text: "Czy na etapie postępowania przygotowawczego Mateusz Zbroiński musi mieć pełnomocnika?",
      },
      {
        label: "4",
        text: "Czy Mateusz Zbroiński jako pokrzywdzony może osobiście skutecznie złożyć wniosek dowodowy?",
      },
      {
        label: "5",
        text: "Czy Mateusz Zbroiński może uchylić się od złożenia zeznań w tej sprawie?",
      },
      {
        label: "6",
        text: "Czy podejrzany będzie mógł zapoznać się ze sporządzoną na piśmie opinią biegłego z zakresu medycyny sądowej dotyczącej obrażeń pokrzywdzonego, jeśli tego zażąda, ale nie złożył wniosku o końcowe zaznajomienie z materiałami postępowania?",
      },
      {
        label: "7",
        text: "Co powinien zrobić prokurator, jeśli ustali, że Maciej Jabłczyński działał w obronie koniecznej?",
      },
      {
        label: "8",
        text: "Czy nieletni Maciej Jabłczyński może samodzielnie ustanowić sobie obrońcę? Kto może ustanowić obrońcę, gdyby nie uczynił tego sam?",
      },
      {
        label: "9",
        text: "Czy rodzice Mateusza Zbroińskiego mogą ustanowić pełnomocnika procesowego w tej sprawie? Na jakiej podstawie?",
      },
      {
        label: "10",
        text: "Co powinien zrobić prokurator w sytuacji, gdy podejrzany Maciej Jabłczyński odmówi podpisania protokołu przesłuchania?",
      },
    ],
  },
  {
    id: "spadkowe-dominik",
    categoryId: "spadkowe",
    title: "Kazus — dziedziczenie po Dominiku G.",
    durationMin: 45,
    format: "multi",
    kazus:
      "Anna G. i Bogdan G. byli małżeństwem. Mieli trzech synów: Cezarego G., Dominika G. oraz Ernesta G. Cezary G. miał dwie córki: Felicję G. i Gabrielę G. Dominik G. często kłócił się z matką i dlatego zawarł z nią (w formie aktu notarialnego) umowę o zrzeczenie się dziedziczenia po nim. Anna G. zmarła w dniu 30 kwietnia 2023 r. Natomiast Dominik G. jadąc na pogrzeb matki zginął w wypadku drogowym w dniu 5.05.2023 r. Dominik G. od 25 lat posiadał nieruchomość, którą nabył grając w karty z kolegami. Henryk T., który w 1998 r. „postawił” nieruchomość w R., następnego dnia po przegranej przekazał Dominikowi klucze do bramy i domu, posadowionego na nieruchomości. Od tego czasu Dominik przeprowadził dwa duże remonty, powiększając powierzchnię domu i wyposażając go w nowoczesne sprzęty. Po śmierci Dominika G. jego ojciec i bracia, których przybrał do pomocy, nie mogą wejść na nieruchomość i do domu, ponieważ zamieszkali tam Henryk T. i jego syn, którzy odmówili wpuszczenia ich i wydania nieruchomości.",
    instruction: "Proszę odpowiedzieć na poniższe pytania",
    questions: [
      { label: "I.A", text: "Na jakiej podstawie dojdzie do dziedziczenia po Dominiku G.?" },
      { label: "I.B", text: "Kto i w jakich udziałach dziedziczy po Dominiku G.?" },
      {
        label: "I.C",
        text: "Dlaczego osoby wskazane w pkt B dziedziczą we wskazanych udziałach spadek po Dominiku G. na wskazanej w pkt A podstawie?",
      },
      { label: "II.A", text: "Jaka jest potencjalna podstawa prawna żądania ojca i braci Dominika G.?" },
      { label: "II.B", text: "Jakie przesłanki muszą być spełnione by ich żądanie było skuteczne?" },
      { label: "II.C", text: "Czy w niniejszym stanie faktycznym przesłanki te są spełnione?" },
      {
        label: "II.D",
        text: "Czy ojciec i bracia Dominika G. mogą skutecznie żądać wpuszczenia i wydania nieruchomości? TAK/NIE",
      },
    ],
  },
  {
    id: "kpk-krakowa-rozboj",
    categoryId: "kpk",
    title: "Kazus — art. 280 § 1 kk (rozbój — udział obrońcy i pełnomocnika w śledztwie)",
    durationMin: 60,
    format: "single",
    kazus:
      "Prokuratura Rejonowa Warszawa-Mokotów prowadzi śledztwo w sprawie rozboju popełnionego na szkodę Tomasza Tomaszewskiego (art. 280 § 1 kk). Pokrzywdzony stracił telefon komórkowy o wartości 1500 zł. Pokrzywdzony ustanowił swoim pełnomocnikiem Piotra Zdańca, który jest radcą prawnym. Prokurator uznał, że pełnomocnik może być ustanowiony wyłącznie przez stronę postępowania, którą nie jest w postępowaniu przygotowawczym pokrzywdzony, a poza tym radca prawny nie może być pełnomocnikiem, bowiem może nim być tylko adwokat. W związku z tym nie dopuścił radcy prawnego Piotra Zdańca do udziału w postępowaniu. Obrońca podejrzanego Piotra Krakówy, adw. Tomysław Zgredzik, złożył wniosek dowodowy o przesłuchanie w charakterze świadka Beaty Nowak na okoliczność tego, gdzie podejrzany przebywał w chwili zdarzenia. Wniosek dowodowy został uwzględniony. W związku z tym obrońca podejrzanego złożył wniosek o dopuszczenie go do udziału w czynności przesłuchania świadka. Prokurator odmówił obrońcy udziału w niej, argumentując, że postępowanie przygotowawcze jest niejawne. Następnie obrońca podejrzanego złożył wniosek o przesłuchanie jego klienta w stanie hipnozy, bowiem nie jest on w stanie przypomnieć sobie wszystkich okoliczności zdarzenia. Prokurator oddalił ten wniosek, uznając, że w polskim procesie karnym badania te są niedopuszczalne z mocy prawa, nawet jeśli podejrzany wyraził na nie zgodę. Podejrzany, który do tej pory odmawiał złożenia wyjaśnień, przesłał listem poleconym w tej sytuacji prokuratorowi wyjaśnienia na piśmie, ale prokurator odmówił ich przyjęcia, uznając, że treść tego rodzaju zapisków nie może zastępować treści wyjaśnień. Podejrzany zawnioskował więc o przesłuchanie go w obecności obrońcy. Prokurator uznał, że przesłuchanie podejrzanego jest możliwe, ale bez obecności obrońcy.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, przy każdej odpowiedzi podając podstawę prawną i uzasadnienie:",
    questions: [
      { label: "1", text: "Czy poprawne było uznanie, że pokrzywdzony nie jest stroną postępowania przygotowawczego?" },
      {
        label: "2",
        text: "Czy poprawne było uznanie, że radca prawny nie może być pełnomocnikiem, a może być nim tylko adwokat?",
      },
      {
        label: "3",
        text: "Czy poprawne było odmówienie udziału obrońcy podejrzanego w przesłuchaniu świadka Beaty Nowak?",
      },
      {
        label: "4",
        text: "Czy poprawne było oddalenie wniosku dowodowego o przeprowadzenie przesłuchania podejrzanego w stanie hipnozy?",
      },
      {
        label: "5",
        text: "Czy poprawne było nieuwzględnienie dowodu z pisemnych wyjaśnień podejrzanego z uwagi na argumentację prokuratora?",
      },
      { label: "6", text: "Czy poprawne było odmówienie udziału obrońcy w przesłuchaniu podejrzanego?" },
      { label: "7", text: "Jaka jest właściwość rzeczowa sądu w tej sprawie?" },
      { label: "8", text: "W jakiej formie powinno być prowadzone postępowanie przygotowawcze w tej sprawie?" },
      {
        label: "9",
        text: "Czy podejrzany miał prawo odmówić składania wyjaśnień w postępowaniu przygotowawczym?",
      },
      {
        label: "10",
        text: "Do kiedy pokrzywdzony mógłby złożyć wniosek o orzeczenie obowiązku naprawienia szkody wyrządzonej utratą telefonu komórkowego?",
      },
    ],
  },
  {
    id: "kpk-kemperski",
    categoryId: "kpk",
    title: "Kazus — art. 148 § 1 kk (trzy zabójstwa — właściwość sądów)",
    durationMin: 60,
    format: "single",
    kazus:
      "Mieszkający stale w Lublinie Edward Kemperski postanowił zabić biskupa Szczecina, bo nie zgadzał się z jego poglądami w kwestiach religijnych. 1 marca 2021 r. biskup udał się w rejs wycieczkowy szwedzkim statkiem „Död Anka”, którego portem macierzystym był Karlsham (Szwecja). Statek dopłynął do Greifswaldu (Niemcy) i 5 marca w czasie postoju w tym porcie Edward Kemperski zabił biskupa Szczecina w jego kabinie, po czym ukrył zwłoki we własnej kabinie. Następnie statek przepłynął do Szczecina i tam 10 marca Edward Kemperski wyrzucił zwłoki biskupa do basenu portowego. Zostały one ujawnione dopiero 11 marca i tego samego dnia PR Szczecin Śródmieście wszczęła śledztwo w sprawie o przestępstwo z art. 148 § 1 kk. W tym czasie statek „Död Anka” płynął już do Gdańska. Tam 14 marca Edward Kemperski zszedł z pokładu i od razu udał się do PO w Gdańsku, gdzie zawiadomił, że kilka dni temu zabił biskupa Szczecina. Prokurator wszczął śledztwo w sprawie o czyn z art. 148 § 1 kk. Po ustaleniu, czego dotyczy śledztwo prowadzone w Szczecinie, oba postępowania zostały połączone i dalsze śledztwo prowadziła PO w Gdańsku, stawiając Edwardowi Kemperskiemu zarzut z art. 148 § 1 kk. Podczas pierwszego przesłuchania w Gdańsku 15 marca Edward Kemperski przyznał się także do zabójstwa swojej żony, Marii Kemperskiej, którą udusił 1 stycznia 2021 r. w czasie urlopu spędzanego wspólnie w Hradcu Kralove (Czechy), a jej ciało przewiózł w bagażniku samochodowym do Polski i zakopał w swoim ogródku przydomowym w Lublinie. Nadto wyjaśnił, że 1 lutego 2021 r. w Olsztynie zabił również mieszkającą tam siostrę, Ilonę Damerską, ciało ukrywając w skrzyni w piwnicy jej domu. PO w Gdańsku ustaliła, że w sprawie zgonu Marii Kemperskiej nie było prowadzone żadne postępowanie, gdyż nikt nie odkrył zniknięcia kobiety. W sprawie zniknięcia Ilony Damerskiej prowadzone było postępowanie przygotowawcze wszczęte przez Prokuraturę Okręgową w Olsztynie w kierunku art. 189 § 2 kk. Postanowienie o wszczęciu wydano 13 marca 2021 roku. Po odnalezieniu w miejscach wskazanych przez podejrzanego ciał żony i siostry, PO w Gdańsku 1 kwietnia dołączyła do swojego śledztwa postępowanie prowadzone przez PO w Olsztynie, a także postawiła Edwardowi Kemperskiemu dwa kolejne zarzuty z art. 148 § 1 kk – zabójstwa żony i zabójstwa siostry. 1 maja 2021 r. niezadowolony z tempa prowadzenia śledztwa Prokurator Generalny zarządził jego przekazanie do prowadzenia PO w Lublinie. Tam 15 maja 2021 r. sporządzony został akt oskarżenia przeciwko Edwardowi Kemperskiemu, zarzucający mu trzy zabójstwa. Został on wniesiony do SO w Lublinie.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, każdą odpowiedź uzasadniając i podając podstawy prawne:",
    questions: [
      { label: "1", text: "Czy SO w Lublinie winien podjąć jakąś decyzję przed wyznaczeniem rozprawy?" },
      {
        label: "2",
        text: "Jakie sądy byłyby rzeczowo i miejscowo właściwe do rozpoznania spraw o poszczególne zabójstwa, gdyby sprawy te były prowadzone oddzielnie?",
      },
      {
        label: "3",
        text: "Czy w niniejszej sprawie występuje łączność podmiotowa i czy sprawy te powinny być prowadzone łącznie?",
      },
      {
        label: "4",
        text: "Kto jest uprawniony do przekazania postępowania przygotowawczego do prowadzenia innej jednostce prokuratury niż właściwa miejscowo?",
      },
      {
        label: "5",
        text: "W jakiej formie musi być prowadzone postępowanie przygotowawcze w sprawach o zabójstwo?",
      },
      {
        label: "6",
        text: "Czy Edward Kemperski musi mieć obrońcę na etapie postępowania sądowego? Jeśli tak, na jakiej podstawie?",
      },
      { label: "7", text: "W jakim składzie orzeka sąd okręgowy w pierwszej instancji w tej sprawie?" },
      {
        label: "8",
        text: "Czy najbliżsi zmarłych pokrzywdzonych mogą wystąpić w sprawie jako oskarżyciele posiłkowi? Do kiedy mogą złożyć stosowne oświadczenie?",
      },
      {
        label: "9",
        text: "Czy obecność oskarżonego na rozprawie przed sądem okręgowym w tej sprawie jest obowiązkowa?",
      },
      {
        label: "10",
        text: "Czy w tej sprawie możliwe byłoby warunkowe umorzenie postępowania albo wydanie wyroku nakazowego?",
      },
    ],
  },
  {
    id: "kpk-kowalski-falszerstwo",
    categoryId: "kpk",
    title: "Kazus — art. 310 § 1 kk (podrabianie znaków pieniężnych)",
    durationMin: 60,
    format: "single",
    kazus:
      "Janowi Kowalskiemu został postawiony zarzut popełnienia przestępstwa z art. 310 § 1 kk (podrabiał polskie znaki pieniężne). Podejrzany odmówił udzielenia odpowiedzi na pytanie, czy przyznaje się do winy i odmówił składania wyjaśnień. Oświadczył jedynie, że chce bronić się osobiście i nie zamierza ustanawiać obrońcy w tej sprawie, bo nie ufa adwokatom, a ponieważ jest zdrowy na ciele i na umyśle oraz ma dostęp do Google, gdzie może znaleźć wszystkie informacje prawne, obrona w jego wykonaniu będzie z pewnością efektywna. Podejrzany odmówił też podpisania protokołu przesłuchania, bo prokuratorom też nie ufa, za to następnego dnia złożył w prokuraturze wniosek dowodowy, w którym domagał się przesłuchania w charakterze świadka przewodniczącego organizacji „Ruch Polityczny i Prawny”, której jest aktywnym członkiem, na okoliczność posiadania przez Jana Kowalskiego nieskazitelnego charakteru. Wniosek ten został przez prokuratora oddalony, jako że okoliczność, która ma być udowodniona, nie ma znaczenia dla rozstrzygnięcia sprawy.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, każdą odpowiedź uzasadniając i podając podstawy prawne:",
    questions: [
      { label: "1", text: "W jakiej formie powinno być prowadzone postępowanie przygotowawcze w tej sprawie?" },
      {
        label: "2",
        text: "Czy możliwe jest, na wniosek podejrzanego, skierowanie przez prokuratora do sądu wniosku o wydanie na posiedzeniu wyroku skazującego i orzeczenie uzgodnionej z oskarżonym kary?",
      },
      { label: "3", text: "Czy możliwe jest w tej sprawie warunkowe umorzenie postępowania?" },
      {
        label: "4",
        text: "Czy na którymś z etapów postępowania Jan Kowalski musi korzystać z pomocy obrońcy? Jeśli tak, na którym (których)?",
      },
      { label: "5", text: "Czy na postanowienie o oddaleniu wniosku dowodowego służy podejrzanemu zażalenie?" },
      {
        label: "6",
        text: "Co powinien zrobić prokurator w sytuacji odmowy podpisania protokołu przesłuchania przez podejrzanego?",
      },
      { label: "7", text: "Czy podejrzany miał prawo odmówić składania wyjaśnień?" },
      {
        label: "8",
        text: "Czy prawidłowe będzie rozpoznanie tej sprawy przez właściwy miejscowo sąd rejonowy? Jeśli nie, co będzie wtedy podstawą apelacji?",
      },
      { label: "9", text: "W jakim składzie powinien orzekać sąd okręgowy w pierwszej instancji w tej sprawie?" },
      {
        label: "10",
        text: "Co powinien zrobić sąd, jeżeli oskarżony mimo obowiązkowej obrony nie ustanowi obrońcy, twierdząc że nie ufa adwokatom? Kto może ustanowić obrońcę z wyboru za oskarżonego?",
      },
    ],
  },
  {
    id: "kpk-tomaszewski-kradziez",
    categoryId: "kpk",
    title: "Kazus — art. 278 § 1 kk (rozprawa pod nieobecność — kradzież telefonu)",
    durationMin: 60,
    format: "single",
    kazus:
      "Przed otwarciem przewodu sądowego w sprawie Jana Tomaszewskiego, oskarżonego o kradzież telefonu komórkowego o wartości 3000 zł (wartość została potwierdzona przedłożoną do akt fakturą) na szkodę Tadeusza Nowakowskiego, okazało się, że oskarżony, mimo prawidłowego zawiadomienia o terminie rozprawy, nie stawił się bez usprawiedliwienia. Na rozprawę nie stawił się też prokurator, powiadomiony wokandą. Sąd przeprowadził rozprawę pod nieobecność oskarżonego i oskarżyciela publicznego. Przed otwarciem przewodu sądowego pokrzywdzony oświadczył, że chce działać w sprawie w charakterze strony. Sąd pouczył w tym momencie Tadeusza Nowakowskiego o prawach oskarżyciela posiłkowego. Następnie sąd przewód otworzył, a po przedstawieniu zarzutów oskarżenia przez protokolanta sędzia odczytał wyjaśnienia złożone w toku dochodzenia przez oskarżonego. Następnie przystąpił do przesłuchania pokrzywdzonego, który w czasie składania zeznań złożył wniosek o naprawienie szkody, bowiem telefonu nie odzyskał. Po złożeniu zeznań przez Tadeusza Nowakowskiego sąd wezwał oczekującą przed salą rozpraw konkubinę Tadeusza Nowakowskiego, Ewę Nowacką, która oświadczyła, że nie chce w tej sprawie zeznawać. Sąd pouczył ją, że nie ma prawa odmowy zeznań. Ewa Nowacka powtórzyła, że nie chce w tej sprawie zeznawać. Wówczas sąd nałożył na nią karę pieniężną w wysokości 1.000 zł. Świadek powtórzyła, że żadna siła nie jest jej w stanie zmusić do zeznawania, wówczas sąd odczytał jej zeznania z dochodzenia. Wobec braku innych wniosków dowodowych sąd zamknął przewód, a następnie, po wysłuchaniu głosów stron i naradzie, ogłosił wyrok skazujący oskarżonego na karę 1 roku pozbawienia wolności z warunkowym zawieszeniem jej wykonania na okres próby wynoszący 2 lata. Jednocześnie sąd nie nałożył na oskarżonego obowiązku naprawienia szkody uznawszy, że wniosek pokrzywdzonego został złożony po terminie.",
    instruction:
      "Czy prawidłowe było (proszę o podanie podstawy prawnej i uzasadnienia przy każdej odpowiedzi):",
    questions: [
      { label: "1", text: "Czy prawidłowe było prowadzenie rozprawy pod nieobecność oskarżonego?" },
      { label: "2", text: "Czy prawidłowe było prowadzenie rozprawy pod nieobecność oskarżyciela publicznego?" },
      { label: "3", text: "Czy prawidłowe było przedstawienie zarzutów oskarżenia przez protokolanta?" },
      { label: "4", text: "Czy prawidłowe było odczytanie wyjaśnień oskarżonego?" },
      { label: "5", text: "Czy prawidłowe było dopuszczenie pokrzywdzonego do udziału w charakterze strony?" },
      { label: "6", text: "Czy prawidłowe było nałożenie na Ewę Nowacką kary pieniężnej?" },
      { label: "7", text: "Czy prawidłowe było odczytanie zeznań Ewy Nowackiej?" },
      {
        label: "8",
        text: "Czy prawidłowe było prowadzenie postępowania przygotowawczego w formie dochodzenia?",
      },
      { label: "9", text: "Czy prawidłowe było nienałożenie na oskarżonego obowiązku naprawienia szkody?" },
      { label: "10", text: "Czy w tej sprawie możliwe byłoby wydanie wyroku nakazowego na posiedzeniu?" },
    ],
  },
  {
    id: "kpk-wolska",
    categoryId: "kpk",
    title: "Kazus — kradzież i znieważenie między osobami najbliższymi (nieletnia sprawczyni)",
    durationMin: 60,
    format: "single",
    kazus:
      "Sebastian Wolski (20 lat) studiuje prawo. Na aukcji internetowej kupił komentarz do kodeksu karnego, za który zapłacił 550 zł. Komentarz ten został mu ukradziony przez jego siostrę, Annę Wolską (17 lat). Rodzeństwo nie pozostaje w dobrych stosunkach, a podłożem konfliktu jest to, że Anna została przysposobiona przez biologicznych rodziców Sebastiana. Sebastian zażądał zwrotu książki, ale siostra zdecydowanie odmówiła. W tej sytuacji mężczyzna, zdenerwowany, nazwał ją „złodziejską ku*wą”, a następnie udał się do pobliskiego komisariatu policji i złożył zawiadomienie o przestępstwie.",
    instruction: "Proszę udzielić odpowiedzi na poniższe pytania, każdą uzasadniając:",
    questions: [
      {
        label: "1",
        text: "Czy samo złożenie zawiadomienia w sprawie dotyczącej kradzieży jest wystarczające do wszczęcia postępowania?",
      },
      { label: "2", text: "Co może zrobić Anna Wolska, która poczuła się obrażona znieważającymi słowami brata?" },
      {
        label: "3",
        text: "Czy Anna Wolska może w sprawie dotyczącej kradzieży działać samodzielnie? Czy może ustanowić sama obrońcę?",
      },
      {
        label: "4",
        text: "Czy Anna Wolska może w sprawie dotyczącej znieważenia działać samodzielnie? Czy może sama ustanowić pełnomocnika?",
      },
      {
        label: "5",
        text: "Sebastian cierpi na schizofrenię paranoidalną. Jakie to ma konsekwencje dla postępowania w sprawie o znieważenie? Czy w sprawie o kradzież w związku z tym faktem musi mieć pełnomocnika?",
      },
      {
        label: "6",
        text: "Sebastian przypomniał sobie, że miesiąc temu siostra nazwała go „je*anym debilem”, kiedy kopnął jej psa. Czy będzie mógł skorzystać z instytucji oskarżenia wzajemnego?",
      },
      {
        label: "7",
        text: "Jaki sąd będzie właściwy rzeczowo do rozpoznania sprawy nieletniej Anny Wolskiej oskarżonej o kradzież?",
      },
      {
        label: "8",
        text: "Do kiedy Sebastian Wolski mógłby cofnąć wniosek o ściganie kradzieży i jakie byłyby tego skutki?",
      },
      {
        label: "9",
        text: "Kto mógłby zostać pełnomocnikiem pokrzywdzonej w sprawie z oskarżenia prywatnego o znieważenie?",
      },
      {
        label: "10",
        text: "Czy Sebastianowi Wolskiemu służyłby środek zaskarżenia na postanowienie o odmowie wszczęcia postępowania w sprawie kradzieży? Jeśli tak, do kogo należałoby je skierować?",
      },
    ],
  },
  {
    id: "kpk-ligawa",
    categoryId: "kpk",
    title: "Kazus — znieważenie i kradzieże (wniosek o ściganie)",
    durationMin: 60,
    format: "single",
    kazus:
      "Piotr Ligawa złożył w komisariacie Policji zawiadomienie o przestępstwach. Podał, że jego brat, Przemysław Ligawa, dopuścił się znieważenia Piotra, nazywając go „s...rwysynem” i „wrednym matkoj...bcą” w obecności dziewczyny Piotra i jego najlepszego przyjaciela, Michała Nowaka, co było dodatkowo bolesne dla zawiadamiającego. Piotr zawiadomił, że Przemysław Ligawa ukradł ponadto ich dziadkowi zabytkowy zegarek wart około 5.000 zł, a dziewczynie Piotra, Karolinie Berns, naszyjnik z pereł wart około 2.000 zł.",
    instruction:
      "Proszę o udzielenie odpowiedzi na poniższe pytania. Każdą odpowiedź należy uzasadnić i podać podstawę prawną.",
    questions: [
      {
        label: "1",
        text: "Czy w przypadku któregoś ze zgłoszonych przestępstw potrzebny jest wniosek o ściganie? Jeśli tak, którego (których) i przez kogo może być zgłoszony?",
      },
      {
        label: "2",
        text: "Jeśli prokurator odmówi wszczęcia dochodzenia w sprawie o znieważenie z uwagi na brak interesu społecznego w ściganiu tego przestępstwa, czy Piotr Ligawa ma jakiś środek zaskarżenia? Jeśli tak, do kogo należy go skierować?",
      },
      {
        label: "3",
        text: "Czy Karolina Berns będzie miała prawo odmówić zeznań, jeśli Przemysław Ligawa stanie się podejrzanym w sprawie kradzieży naszyjnika z pereł?",
      },
      {
        label: "4",
        text: "Jeśli prokurator wyda postanowienie o umorzeniu dochodzenia w sprawie kradzieży na szkodę Karoliny Berns, czy przysługuje jakiś środek zaskarżenia na tę decyzję? Jeśli tak, jaki, komu i do kogo należy go skierować?",
      },
      {
        label: "5",
        text: "Jeśli prokurator skieruje akt oskarżenia w sprawie o kradzież z art. 278 § 1 kk na szkodę Karoliny Berns, czy sąd będzie mógł: a) wydać na posiedzeniu wyrok warunkowo umarzający postępowanie; b) wydać wyrok nakazowy na posiedzeniu bez udziału stron; c) po otwarciu przewodu sądowego umorzyć postępowanie z uwagi na brak danych dostatecznie uzasadniających popełnienie przestępstwa; d) rozpoznać sprawę pod nieobecność prokuratora; e) rozpoznać sprawę pod nieobecność oskarżonego?",
      },
      {
        label: "6",
        text: "W jakiej formie powinno być prowadzone postępowanie przygotowawcze w sprawie kradzieży naszyjnika na szkodę Karoliny Berns?",
      },
      {
        label: "7",
        text: "Czy prokurator mógłby objąć ściganiem przestępstwo znieważenia mimo braku skargi pokrzywdzonego? Na jakiej podstawie?",
      },
      {
        label: "8",
        text: "Czy dziadek mógłby cofnąć wniosek o ściganie kradzieży zegarka? Do kiedy i jakie byłyby tego skutki?",
      },
      { label: "9", text: "Czy Przemysław Ligawa mógłby odmówić składania wyjaśnień w charakterze podejrzanego?" },
      {
        label: "10",
        text: "Czy w sprawie kradzieży naszyjnika możliwe byłoby warunkowe umorzenie postępowania?",
      },
    ],
  },
  {
    id: "kpk-nowak-obronca",
    categoryId: "kpk",
    title: "Kazus — art. 148 § 1 kk (obrońca radca prawny — zabójstwo żony)",
    durationMin: 60,
    format: "single",
    kazus:
      "Tadeusz Nowak jest radcą prawnym, który prowadzi indywidualną kancelarię prawną i nie pozostaje w stosunku pracy. 30 czerwca 2022 roku został ustanowiony przez 48-letniego Jana Kowalskiego obrońcą w sprawie prowadzonej przez Prokuraturę Rejonową Warszawa-Mokotów. Podejrzanemu Janowi Kowalskiemu został wcześniej postawiony zarzut zabójstwa żony, Jolanty Kowalskiej.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, każdą odpowiedź uzasadniając i podając podstawę prawną.",
    questions: [
      { label: "1", text: "Czy Tadeusz Nowak może być obrońcą podejrzanego Jana Kowalskiego?" },
      { label: "2", text: "Czy matka Jolanty Kowalskiej może ustanowić pełnomocnika w tej sprawie?" },
      {
        label: "3",
        text: "Czy Tadeusz Nowak może zostać zwolniony przez sąd z tajemnicy obrończej i przesłuchany jako świadek w tej sprawie?",
      },
      {
        label: "4",
        text: "Czy w kancelarii Tadeusza Nowaka Policja może przeprowadzić przeszukanie celem znalezienia i zabezpieczenia materiałów dotyczących tej sprawy?",
      },
      { label: "5", text: "Czy podejrzany może odmówić składania wyjaśnień w tej sprawie?" },
      { label: "6", text: "Czy podejrzany może na którymś z etapów postępowania złożyć wyjaśnienia na piśmie?" },
      {
        label: "7",
        text: "Czy w tym przypadku zachodzi przypadek obrony obligatoryjnej (należy przyjąć, że stan zdrowia Jana Kowalskiego jest bardzo dobry)?",
      },
      { label: "8", text: "Czy Jan Kowalski na którymkolwiek etapie postępowania może dobrowolnie poddać się karze?" },
      { label: "9", text: "Czy sąd może rozpoznać tę sprawę w trybie przyspieszonym?" },
      { label: "10", text: "W jakiej formie powinno być prowadzone postępowanie przygotowawcze w tej sprawie?" },
    ],
  },
  {
    id: "kpk-krasuski-rower",
    categoryId: "kpk",
    title: "Kazus — art. 278 § 1 kk (kradzież roweru — rozprawa przed sądem rejonowym)",
    durationMin: 60,
    format: "single",
    kazus:
      "W sprawie o kradzież zwykłą (art. 278 § 1 kk) roweru o wartości 1200 zł na szkodę Adama Krasuskiego przed Sądem Rejonowym dla m. st. Warszawy na pierwszy termin rozprawy stawili się: świadek Rozalia Bułak – teściowa oskarżonego, świadek Sławomir Dąbkowski – siostrzeniec oskarżonego i biegły z zakresu wyceny rowerów – Piotr Giedroyć. Nie stawił się wezwany także jako świadek pokrzywdzony Adam Krasuski – wezwanie doręczone prawidłowo, brak wiadomości o przyczynach niestawiennictwa.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, każdą odpowiedź uzasadniając i podając przy każdej podstawę prawną.",
    questions: [
      { label: "1", text: "W jakim trybie prowadzone będzie postępowanie sądowe?" },
      {
        label: "2",
        text: "Czy sąd może prowadzić postępowanie pod nieobecność: a) prokuratora; b) oskarżonego; c) pokrzywdzonego?",
      },
      {
        label: "3",
        text: "Czy sąd może skazać oskarżonego za kradzież z włamaniem (art. 279 § 1 kk), jeśli w toku postępowania ustali, że rower znajdował się w zamkniętej na kłódkę komórce, a sprawca tę kłódkę przepiłował?",
      },
      { label: "4", text: "Czy zeznań mogą odmówić: a) Rozalia Bułak; b) Sławomir Dąbkowski?" },
      {
        label: "5",
        text: "Czy przed odebraniem opinii ustnej biegły Piotr Giedroyć zostanie uprzedzony o odpowiedzialności karnej za składanie fałszywych zeznań?",
      },
      { label: "6", text: "Czy sąd może odczytać wyjaśnienia oskarżonego złożone w postępowaniu przygotowawczym?" },
      { label: "7", text: "Do którego momentu pokrzywdzony Adam Krasuski może złożyć wniosek o odszkodowanie?" },
      { label: "8", text: "Czy podejrzany mógł odmówić składania wyjaśnień w postępowaniu przygotowawczym?" },
      {
        label: "9",
        text: "Czy pokrzywdzony Adam Krasuski może wystąpić w tej sprawie jako oskarżyciel posiłkowy? Do którego momentu może złożyć stosowne oświadczenie?",
      },
      { label: "10", text: "Czy w tej sprawie możliwe byłoby warunkowe umorzenie postępowania?" },
    ],
  },
  {
    id: "kpk-kowalski-rozboj-noz",
    categoryId: "kpk",
    title: "Kazus — art. 280 § 2 kk (rozbój z użyciem noża)",
    durationMin: 60,
    format: "single",
    kazus:
      "Janowi Kowalskiemu został postawiony zarzut popełnienia przestępstwa z art. 280 § 2 kk (rozboju z użyciem noża). Podejrzany odmówił udzielenia odpowiedzi na pytanie, czy przyznaje się do winy i odmówił składania wyjaśnień. Oświadczył jedynie, że wolałby spisać, co ma do powiedzenia, i że chce bronić się osobiście i nie zamierza ustanawiać obrońcy w tej sprawie, bo nie ufa adwokatom, a ponieważ jest zdrowy na ciele i na umyśle oraz ma dostęp do Google, gdzie może znaleźć wszystkie informacje potrzebne, obrona w jego wykonaniu będzie z pewnością efektywna. Podejrzany odmówił też podpisania protokołu przesłuchania, bo prokuratorom również nie ufa, za to następnego dnia złożył w prokuraturze wniosek dowodowy, w którym domagał się przesłuchania w charakterze świadka przewodniczącego organizacji „Ruch Polityczny i Prawny”, której jest aktywnym członkiem, na okoliczność zasług Jana Kowalskiego dla dynamicznego rozwoju tej organizacji.",
    instruction:
      "Proszę odpowiedzieć na poniższe pytania, każdą odpowiedź uzasadniając i podając podstawy prawne:",
    questions: [
      { label: "1", text: "W jakiej formie powinno być prowadzone postępowanie przygotowawcze w tej sprawie?" },
      {
        label: "2",
        text: "Czy możliwe jest, na wniosek podejrzanego, skierowanie przez prokuratora do sądu wniosku o wydanie na posiedzeniu wyroku skazującego i orzeczenie uzgodnionej z oskarżonym kary?",
      },
      {
        label: "3",
        text: "Czy na którymś z etapów postępowania Jan Kowalski musi korzystać z pomocy obrońcy? Jeśli tak, na którym (których)? Gdyby obrona była obligatoryjna, a oskarżony nie miałby obrońcy, to co będzie podstawą apelacji?",
      },
      { label: "4", text: "Jaką decyzję powinien podjąć prokurator co do wniosku dowodowego oskarżonego?" },
      {
        label: "5",
        text: "Co powinien zrobić prokurator w sytuacji odmowy podpisania protokołu przesłuchania przez podejrzanego?",
      },
      {
        label: "6",
        text: "Czy podejrzany miał prawo do odmowy składania wyjaśnień? Czy mógł złożyć wyjaśnienia na piśmie?",
      },
      {
        label: "7",
        text: "Czy prawidłowe będzie rozpoznanie tej sprawy przez właściwy miejscowo sąd rejonowy? Jeśli nie, co będzie wtedy podstawą apelacji?",
      },
      { label: "8", text: "Czy w tej sprawie możliwe jest warunkowe umorzenie postępowania?" },
      { label: "9", text: "W jakim składzie powinien orzekać sąd okręgowy w pierwszej instancji w tej sprawie?" },
      {
        label: "10",
        text: "Czy obecność oskarżonego na rozprawie przed sądem okręgowym w tej sprawie jest obowiązkowa?",
      },
    ],
  },
];
