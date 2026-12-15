// ====== Wzory wypracowań – dane (12 wzorów, bank akapitów, szablony) ======
// Wzory napisane od nowa, poziom mocnego ucznia 8 klasy. Służą do ćwiczeń, nie do oddawania jako pracy domowej.
const WZORY = [
{
 id:"W1", form:"rozprawka", short:"Odwaga a strach",
 topic:"Czy prawdziwa odwaga polega na tym, że nie czujemy strachu? Napisz rozprawkę. Odwołaj się do wybranej lektury obowiązkowej oraz do innego utworu literackiego.",
 lek:["hobbit","chlopcy","kamienie"],
 lnk:["Uważam jednak, że","Po pierwsze,","Dowodem na to jest","Ten przykład pokazuje, że","Kolejnym argumentem jest to, że","Potwierdza to","udowodnił, że","Ponadto","Ich postawa pokazuje, że","Podsumowując,"],
 paras:[
  {k:"Wstęp i teza", s:["Odwaga kojarzy się zwykle z bohaterami, którzy niczego się nie boją.","W filmach superbohaterowie skaczą z dachów i walczą z potworami bez mrugnięcia okiem.","Uważam jednak, że prawdziwa odwaga nie polega na braku strachu, lecz na działaniu mimo lęku.","Spróbuję udowodnić tę tezę, odwołując się do literatury."],
   t:[["Które zdanie jest tezą?",2]],
   n:"Dwa pierwsze zdania wprowadzają w temat obrazem, z którym teza się nie zgadza. Teza jest wyraźna („Uważam, że…”) i odpowiada wprost na pytanie z tematu – to egzaminator sprawdza najpierw. Ostatnie zdanie zapowiada dalszą część pracy, co pomaga w kompozycji."},
  {k:"Argument 1 + lektura obowiązkowa", s:["Po pierwsze, odważny jest ten, kto potrafi pokonać własny strach.","Dowodem na to jest postać Bilba Bagginsa z „Hobbita” J.R.R. Tolkiena.","Bilbo był spokojnym hobbitem, który najbardziej cenił wygodną norkę i dobre jedzenie.","Kiedy musiał sam zejść ciemnym tunelem do legowiska smoka Smauga, bał się tak bardzo, że na chwilę się zatrzymał.","Mimo to ruszył dalej.","Narrator podkreśla, że był to najodważniejszy czyn w jego życiu, ważniejszy niż wszystkie późniejsze przygody.","Ten przykład pokazuje, że odwaga to zrobienie kroku naprzód, choć serce podpowiada ucieczkę."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",6]],
   n:"Schemat: argument → przykład → wniosek. Najpierw argument, dopiero potem lektura (zaczynanie od lektury to częsty błąd). Pełny tytuł w cudzysłowie i autor. Jedna scena zamiast streszczenia – to pokazuje znajomość lektury. Ostatnie zdanie wyjaśnia, jak przykład dowodzi argumentu."},
  {k:"Argument 2 + inny utwór", s:["Kolejnym argumentem jest to, że odwaga nie zależy od siły ani wieku.","Potwierdza to historia Ernesta Nemeczka z powieści Ferenca Molnára „Chłopcy z Placu Broni”.","Nemeczek był najmniejszy i najsłabszy w grupie, a koledzy często go lekceważyli.","Na pewno czuł strach, kiedy sam zakradł się do Ogrodu Botanicznego, gdzie zbierały się Czerwone Koszule.","Gdy wrogowie go złapali i za karę zanurzyli w zimnej wodzie, nie poprosił o litość.","Później, chory i z gorączką, przybiegł na bitwę o plac i powalił samego Feriego Acza.","Nemeczek udowodnił, że nawet najsłabszy może okazać się najodważniejszy, jeśli dla ważnej sprawy przezwycięży lęk."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",6]],
   n:"„Inny utwór” może być drugą lekturą obowiązkową. Argument 2 to nowa myśl (siła i wiek), a nie powtórzenie argumentu 1. Konkretne nazwy (Czerwone Koszule, Feri Acz) pokazują znajomość książki bez streszczania."},
  {k:"Argument 3 (wzmacnia pracę)", s:["Ponadto odwaga często rodzi się z odpowiedzialności za innych.","Bohaterowie „Kamieni na szaniec” Aleksandra Kamińskiego wiedzieli, że akcja pod Arsenałem może zakończyć się ich śmiercią.","Zośka i jego koledzy nie byli wolni od strachu, ale chcieli uwolnić przyjaciela, Rudego, aresztowanego i torturowanego przez gestapo.","Ich postawa pokazuje, że los drugiego człowieka może być ważniejszy niż własny lęk."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",3]],
   n:"Do zaliczenia wystarczą dwa argumenty. Trzeci, ułożony od słabszego do mocniejszego, pomaga zdobyć najwyższą ocenę za argumentację. Jest krótki: cztery zdania, ten sam schemat."},
  {k:"Zakończenie", s:["Podsumowując, przytoczone przykłady potwierdzają moją tezę: odwaga nie oznacza braku strachu.","Bilbo, Nemeczek i harcerze z Szarych Szeregów bali się, ale nie pozwolili, by strach decydował za nich.","To dobra wiadomość także dla nas – nie trzeba być nieustraszonym, żeby postąpić dzielnie."],
   t:[["Które zdanie powtarza tezę innymi słowami?",0]],
   n:"Zakończenie potwierdza tezę nowymi słowami i w jednym zdaniu zbiera wszystkie przykłady. Ostatnie zdanie dodaje refleksję, zamiast powtarzać wstęp."}
 ],
 ex:[
  ["Dlaczego scena w tunelu Smauga dowodzi, że odwaga to działanie mimo strachu?","Bo Bilbo bardzo się bał, a mimo to poszedł dalej sam. Gdyby nie czuł strachu, jego czyn nie byłby tak wielki – odwagę widać właśnie w pokonaniu lęku."],
  ["Czym różni się argument 2 od argumentu 1?","Argument 1 mówi, że odwaga to pokonanie strachu. Argument 2 dodaje nową myśl: odwaga nie zależy od siły ani wieku – dlatego przykładem jest najsłabszy chłopiec w grupie."],
  ["Co robi zakończenie, czego nie robi wstęp?","Potwierdza tezę, zbiera wszystkie trzy przykłady w jednym zdaniu i dodaje osobistą refleksję. Wstęp tylko wprowadza temat i stawia tezę."]
 ],
 plan:["Wstęp: odwaga kojarzy się z brakiem strachu → teza: odwaga to działanie mimo lęku","Argument 1: odważny pokonuje własny strach → Bilbo w tunelu Smauga („Hobbit”)","Argument 2: odwaga nie zależy od siły i wieku → Nemeczek („Chłopcy z Placu Broni”)","Argument 3: odwaga z odpowiedzialności za innych → akcja pod Arsenałem („Kamienie na szaniec”)","Zakończenie: potwierdzenie tezy + refleksja"],
 twin:{t:"T1", h:"Ta sama budowa: wstęp z tezą, trzy argumenty (argument → przykład → wniosek), zakończenie. Możesz użyć tych samych lektur, ale z innej strony: Nemeczek poświęca zdrowie dla kolegów, harcerze ryzykują życie dla Rudego, Bilbo ryzykuje dla krasnoludów."}
},
{
 id:"W2", form:"rozprawka", short:"Druga szansa",
 topic:"Czy warto dać drugą szansę komuś, kto zawinił? Napisz rozprawkę. Odwołaj się do wybranej lektury obowiązkowej oraz do innego utworu literackiego.",
 lek:["narnia","wigilia","tadeusz"],
 lnk:["Moim zdaniem","Uzasadnię to","Po pierwsze,","Przykładem jest","Kolejnym argumentem jest to, że","Świadczy o tym","Ponadto","To pokazuje, że","Podsumowując,"],
 paras:[
  {k:"Wstęp i teza", s:["Każdy z nas czasem popełnia błędy, a niektóre z nich bardzo ranią innych.","Wtedy pojawia się pytanie, czy osoba, która zawiniła, zasługuje na przebaczenie.","Moim zdaniem warto dać drugą szansę komuś, kto szczerze żałuje, ponieważ przebaczenie może całkowicie zmienić człowieka.","Uzasadnię to na przykładach z lektur."],
   t:[["Które zdanie jest tezą?",2]],
   n:"Wstęp prowadzi od ogólnej obserwacji do pytania z tematu. Teza ma warunek („kto szczerze żałuje”) i uzasadnienie („ponieważ…”). Taka dokładna teza jest mocniejsza niż samo „tak”."},
  {k:"Argument 1 + lektura obowiązkowa", s:["Po pierwsze, przebaczenie pomaga winowajcy stać się lepszym.","Przykładem jest Edmund z powieści C.S. Lewisa „Opowieści z Narnii. Lew, czarownica i stara szafa”.","Chłopiec zdradził rodzeństwo, bo Biała Czarownica obiecała mu słodycze i władzę.","Aslan nie odrzucił go jednak, lecz oddał za niego życie na Kamiennym Stole.","Edmund zrozumiał swój błąd: w bitwie to on rozbił różdżkę Czarownicy, a później został sprawiedliwym królem.","Druga szansa sprawiła, że ze zdrajcy stał się lojalnym bratem."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",5]],
   n:"Z lektury wybrane są tylko te zdarzenia, które pokazują przemianę: zdrada → przebaczenie → nowa postawa. Nie ma streszczenia całej powieści."},
  {k:"Argument 2 + inny utwór", s:["Kolejnym argumentem jest to, że druga szansa może zmienić nawet kogoś, kto przez wiele lat krzywdził innych.","Świadczy o tym historia Ebenezera Scrooge’a z „Opowieści wigilijnej” Charlesa Dickensa.","Scrooge był chciwym i samotnym skąpcem, który gardził biednymi i świętami.","Duchy pokazały mu przeszłość, teraźniejszość i smutną przyszłość, ale nie skazały go od razu – dały mu czas na poprawę.","Rano Scrooge stał się hojny: posłał rodzinie Cratchitów wielkiego indyka i zaopiekował się małym Timem.","Gdyby nie otrzymał tej szansy, umarłby samotny i nikt by po nim nie płakał."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie pokazuje skutek drugiej szansy?",4]],
   n:"Nowy argument: szansa pomaga nawet „beznadziejnym przypadkom”. Ostatnie zdanie to wniosek w formie „gdyby nie…” – dobry sposób, żeby pokazać, ile znaczyła druga szansa."},
  {k:"Argument 3", s:["Ponadto przebaczenie przynosi spokój nie tylko winowajcy, ale także temu, kto przebacza.","W „Panu Tadeuszu” Adama Mickiewicza Jacek Soplica, który kiedyś zabił Stolnika Horeszkę, przez lata odkupywał swoją winę jako ksiądz Robak.","Umierający wyznał prawdę Gerwazemu, wiernemu słudze Horeszków.","Klucznik, który przez całe życie pragnął zemsty, przebaczył mu.","To pokazuje, że druga szansa kończy nienawiść i pozwala obu stronom zacząć od nowa."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",4]],
   n:"Trzeci argument patrzy z drugiej strony: co przebaczenie daje temu, kto przebacza. Dzięki temu argumentacja jest pełniejsza."},
  {k:"Zakończenie", s:["Podsumowując, uważam, że warto dawać drugą szansę.","Edmund, Scrooge i Jacek Soplica dowodzą, że człowiek, któremu przebaczono, potrafi naprawić swoje błędy.","Oczywiście przebaczenie ma sens wtedy, gdy winowajca naprawdę żałuje.","Dlatego zanim kogoś skreślimy, warto pomyśleć, kim mógłby się stać, gdybyśmy mu zaufali."],
   t:[["Które zdanie powtarza tezę?",0]],
   n:"Zakończenie wraca do warunku z tezy („gdy naprawdę żałuje”) – praca jest spójna od początku do końca."}
 ],
 ex:[
  ["Dlaczego w tezie jest warunek „kto szczerze żałuje”?","Bo bez żalu przebaczenie mogłoby zachęcać do dalszego zła. Warunek sprawia, że teza jest dokładniejsza i trudniej ją podważyć."],
  ["Który przykład pokazuje, że przebaczenie pomaga też temu, kto przebacza? Wyjaśnij.","Przykład z „Pana Tadeusza”: Gerwazy przez całe życie żył zemstą, a przebaczając Jackowi Soplicy, sam się od niej uwolnił."],
  ["Dlaczego Scrooge to dobry przykład do argumentu 2?","Bo krzywdził innych przez wiele lat, a mimo to zmienił się po jednej nocy, kiedy dostał szansę. To dowód, że nawet ktoś bardzo zły może się poprawić."]
 ],
 plan:["Wstęp: każdy popełnia błędy → teza: warto dać drugą szansę temu, kto szczerze żałuje","Argument 1: przebaczenie pomaga stać się lepszym → Edmund i Aslan („Opowieści z Narnii”)","Argument 2: szansa zmienia nawet wieloletniego krzywdziciela → Scrooge („Opowieść wigilijna”)","Argument 3: przebaczenie daje spokój obu stronom → Jacek Soplica i Gerwazy („Pan Tadeusz”)","Zakończenie: potwierdzenie tezy + warunek szczerego żalu"],
 twin:{t:"T3", h:"Te same lektury pasują, ale zmień argumenty: nie „przebaczenie”, tylko „co sprawia, że człowiek się zmienia” – np. strach przed samotnością (Scrooge), cudza dobroć (Edmund), wyrzuty sumienia (Jacek Soplica)."}
},
{
 id:"W3", form:"rozprawka", short:"Chciwość",
 topic:"Czy chciwość zawsze prowadzi do nieszczęścia? Napisz rozprawkę. Odwołaj się do wybranej lektury obowiązkowej oraz do innego utworu literackiego.",
 lek:["wigilia","hobbit","balladyna"],
 lnk:["Uważam, że","Po pierwsze,","Najlepiej widać to na przykładzie","Kolejnym argumentem jest to, że","Potwierdza to","Ten przykład pokazuje, że","Ponadto","Podsumowując,"],
 paras:[
  {k:"Wstęp i teza", s:["Pieniądze i bogactwo są potrzebne, ale mogą też zawładnąć człowiekiem.","Chciwość to pragnienie posiadania coraz więcej, bez względu na innych.","Uważam, że chciwość zawsze prowadzi do nieszczęścia – samego chciwca albo ludzi wokół niego.","Postaram się to wykazać na przykładach z literatury."],
   t:[["Które zdanie jest tezą?",2]],
   n:"Drugie zdanie definiuje pojęcie z tematu. To dobry sposób na wstęp, gdy temat zawiera trudne słowo (chciwość, patriotyzm, odwaga)."},
  {k:"Argument 1 + lektura obowiązkowa", s:["Po pierwsze, chciwość odbiera człowiekowi bliskich.","Najlepiej widać to na przykładzie Ebenezera Scrooge’a z „Opowieści wigilijnej” Charlesa Dickensa.","Scrooge był bardzo bogaty, ale żył samotnie w zimnym, ciemnym domu.","Duch Minionych Świąt pokazał mu, że kiedyś stracił ukochaną narzeczoną, bo pieniądze stały się dla niego ważniejsze niż ona.","Bogactwo nie dało mu ani radości, ani przyjaciół.","Chciwość zamieniła jego życie w samotność."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",5]],
   n:"Przykład zawiera mało znany, ale ważny szczegół (utracona narzeczona). Takie szczegóły pokazują, że uczeń naprawdę przeczytał lekturę."},
  {k:"Argument 2 + inny utwór", s:["Kolejnym argumentem jest to, że chciwość niszczy przyjaźń i może doprowadzić do wojny.","Potwierdza to postawa Thorina Dębowej Tarczy z „Hobbita” J.R.R. Tolkiena.","Gdy krasnoludy odzyskały skarb Samotnej Góry, Thorin nie chciał oddać nikomu ani jednej monety, choć mieszkańcy zniszczonego Miasta na Jeziorze stracili przez smoka wszystko.","Z powodu złota omal nie doszło do bitwy krasnoludów z ludźmi i elfami, a Bilba, który próbował temu zapobiec, Thorin w gniewie wypędził.","Dopiero umierając, krasnolud zrozumiał, że przyjaźń jest cenniejsza od złota.","Ten przykład pokazuje, że chciwość zaślepia nawet szlachetnych bohaterów."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",5]],
   n:"Argument 2 jest mocniejszy niż 1: chciwość szkodzi już nie tylko chciwcowi, ale całym społecznościom. Kolejność od słabszego do mocniejszego to dobra kompozycja."},
  {k:"Argument 3", s:["Ponadto chciwość może popchnąć człowieka do zbrodni, za którą przychodzi kara.","W „Balladynie” Juliusza Słowackiego tytułowa bohaterka zabiła siostrę Alinę, aby poślubić bogatego Kirkora.","Potem dla władzy i majątku popełniała kolejne zbrodnie, aż została królową.","Nie zaznała jednak szczęścia – dręczyły ją wyrzuty sumienia, a na końcu zginęła rażona piorunem.","Chciwość dała jej koronę, ale odebrała spokój i życie."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",4]],
   n:"Najmocniejszy przykład na koniec. Wniosek ma formę kontrastu („dała… ale odebrała…”), który dobrze się zapamiętuje."},
  {k:"Zakończenie", s:["Podsumowując, chciwość zawsze prowadzi do nieszczęścia.","Scrooge stracił miłość, Thorin pogodził się z przyjaciółmi dopiero przed śmiercią, a Balladyna zginęła.","Pieniądze same w sobie nie są złe, ale gdy stają się najważniejsze, człowiek przestaje widzieć innych ludzi.","Warto o tym pamiętać, zanim zaczniemy mierzyć szczęście tym, co posiadamy."],
   t:[["Które zdanie powtarza tezę?",0]],
   n:"Trzecie zdanie dodaje ważne rozróżnienie (pieniądze ≠ chciwość). Pokazuje dojrzałe myślenie, a nie tylko powtórzenie tezy."}
 ],
 ex:[
  ["Dlaczego teza mówi o nieszczęściu „samego chciwca albo ludzi wokół niego”?","Bo w niektórych przykładach cierpi głównie chciwiec (Scrooge), a w innych także inni (Alina, mieszkańcy Miasta na Jeziorze). Taka teza obejmuje oba przypadki."],
  ["Jaki argument ilustruje Thorin i dlaczego pasuje?","Że chciwość niszczy przyjaźń. Thorin dla złota wypędził Bilba i był gotów walczyć z sojusznikami; dopiero przed śmiercią zrozumiał, że przyjaźń jest cenniejsza."],
  ["Dlaczego Balladyna jest na końcu, a nie na początku?","Bo to najmocniejszy przykład: chciwość doprowadziła ją do morderstwa i śmierci. Argumenty układa się od najsłabszego do najmocniejszego."]
 ],
 plan:["Wstęp: definicja chciwości → teza: chciwość zawsze prowadzi do nieszczęścia","Argument 1: odbiera bliskich → samotny Scrooge i utracona narzeczona („Opowieść wigilijna”)","Argument 2: niszczy przyjaźń, grozi wojną → Thorin i skarb („Hobbit”)","Argument 3: prowadzi do zbrodni i kary → Balladyna","Zakończenie: tezę + pieniądze same w sobie nie są złe"],
 twin:{t:"T6", h:"Zmień tezę na np. „Pieniądze nie dają szczęścia, choć mogą je ułatwić”. Scrooge pasuje wprost, a jako przykład przeciwny możesz dać rodzinę Cratchitów – biednych, ale szczęśliwych."}
},
{
 id:"W4", form:"rozprawka", short:"Krzywda i kara (hipoteza)",
 topic:"Czy za krzywdę wyrządzoną innym zawsze trzeba zapłacić? Napisz rozprawkę. Odwołaj się do wybranej lektury obowiązkowej oraz do innego utworu literackiego.",
 lek:["dziady","switezianka","zemsta"],
 lnk:["Spróbuję rozważyć argumenty za i przeciw","przemawia przede wszystkim","Podobnie jest","Ten utwór pokazuje, że","Z drugiej strony","Ten przykład pokazuje, że","Po rozważeniu argumentów dochodzę do wniosku, że","Dlatego"],
 paras:[
  {k:"Wstęp z hipotezą", s:["W baśniach zło zawsze zostaje ukarane, a dobro nagrodzone.","Czy jednak tak jest naprawdę i czy za każdą krzywdę trzeba zapłacić?","Spróbuję rozważyć argumenty za i przeciw, a odpowiedź podam w zakończeniu."],
   t:[["Które zdanie pokazuje, że to rozprawka z hipotezą, a nie z tezą?",2]],
   n:"Hipoteza: zamiast od razu odpowiadać, piszący stawia pytanie i obiecuje odpowiedź na końcu. To dozwolona forma rozprawki – ale wtedy zakończenie MUSI zawierać jasną odpowiedź."},
  {k:"Argument „za” + lektura obowiązkowa", s:["Za tym, że krzywda zawsze wraca, przemawia przede wszystkim II część „Dziadów” Adama Mickiewicza.","Podczas obrzędu pojawia się duch Złego Pana, który za życia był okrutny dla swoich poddanych i pozwalał im głodować.","Po śmierci sam cierpi straszny głód, ponieważ ptaki wyrywają mu każdy kęs jedzenia.","Chór powtarza, że „kto nie był ni razu człowiekiem, temu człowiek nic nie pomoże”.","Kara spotyka go więc dopiero po śmierci, ale jest nieunikniona."],
   t:[["Które zdanie zawiera cytat z lektury?",3],["Które zdanie jest wnioskiem?",4]],
   n:"Krótki, dokładny cytat to mocny dowód znajomości lektury. Cytuj tylko to, czego jesteś pewien – lepiej napisać własnymi słowami niż przekręcić cytat."},
  {k:"Drugi argument „za”", s:["Podobnie jest w balladzie „Świtezianka” tego samego autora.","Młody strzelec przysięgał wierność tajemniczej dziewczynie, ale szybko złamał słowo, gdy zobaczył piękną nimfę.","Za zdradę spotkała go surowa kara: wody jeziora wciągnęły go w głąb, a jego dusza została na zawsze przy brzegu.","Ten utwór pokazuje, że w świecie ballad natura sama wymierza sprawiedliwość."],
   t:[["Które zdanie mówi o winie bohatera?",1],["Które zdanie jest wnioskiem?",3]],
   n:"Zwrot „Podobnie jest…” łączy ten akapit z poprzednim: oba przykłady wspierają tę samą stronę."},
  {k:"Kontrargument", s:["Z drugiej strony nie zawsze krzywda kończy się karą.","W „Zemście” Aleksandra Fredry Cześnik i Rejent przez lata dokuczali sobie nawzajem i kłócili się o mur dzielący zamek.","Komedia kończy się jednak nie karą, lecz zgodą i ślubem Wacława z Klarą.","Ten przykład pokazuje, że zamiast kary czasem przychodzi pojednanie – zwłaszcza gdy obie strony zawiniły."],
   t:[["Które zdanie wprowadza kontrargument?",0]],
   n:"Kontrargument pokazuje, że piszący rozważa obie strony. W rozprawce z hipotezą to bardzo ważne i podnosi ocenę za argumentację."},
  {k:"Zakończenie z odpowiedzią", s:["Po rozważeniu argumentów dochodzę do wniosku, że za poważną krzywdę prędzej czy później trzeba zapłacić – jeśli nie przed ludźmi, to przed własnym sumieniem.","Zły Pan i strzelec ze „Świtezianki” ponieśli karę, bo nie żałowali swoich czynów.","Bohaterowie „Zemsty” uniknęli jej dzięki pojednaniu.","Dlatego najlepszym sposobem, by naprawić krzywdę, jest przyznanie się do winy i prośba o przebaczenie."],
   t:[["Które zdanie odpowiada na pytanie ze wstępu?",0]],
   n:"Odpowiedź na hipotezę jest jasna i uwzględnia kontrargument („jeśli nie przed ludźmi, to przed sumieniem”). Ostatnie zdanie to praktyczny wniosek."}
 ],
 ex:[
  ["Czym różni się rozprawka z hipotezą od rozprawki z tezą?","W rozprawce z tezą odpowiedź jest we wstępie i potem ją udowadniamy. W rozprawce z hipotezą we wstępie stawiamy pytanie, rozważamy argumenty za i przeciw, a odpowiedź podajemy dopiero w zakończeniu."],
  ["Po co w tej pracy przykład z „Zemsty”?","To kontrargument. Pokazuje, że krzywda nie zawsze kończy się karą, dzięki czemu wniosek jest bardziej przemyślany: kara przychodzi wtedy, gdy nie ma żalu i pojednania."],
  ["Dlaczego cytat z „Dziadów” wzmacnia argument?","Bo jest krótki, dokładny i wyraża morał utworu: kto był bez serca dla innych, sam nie dostanie pomocy. Taki cytat pokazuje dobrą znajomość lektury."]
 ],
 plan:["Wstęp: w baśniach zło zawsze jest ukarane → pytanie (hipoteza), odpowiedź w zakończeniu","Za: Zły Pan cierpi głód po śmierci („Dziady” cz. II) + cytat","Za: strzelec ukarany za złamanie przysięgi („Świtezianka”)","Przeciw: Cześnik i Rejent – zgoda zamiast kary („Zemsta”)","Zakończenie: odpowiedź – za krzywdę się płaci, chyba że przyjdzie żal i pojednanie"],
 twin:{t:"T5", h:"Spróbuj znów formy z hipotezą: argumenty za i przeciw, odpowiedź na końcu. „Zemsta” pasuje wprost, a „Pan Tadeusz” (Gerwazy i Jacek Soplica) pokazuje, że zemsta nie daje szczęścia, a przebaczenie – tak."}
},
{
 id:"W5", form:"rozprawka", short:"Walka o ideały",
 topic:"Czy warto walczyć o swoje ideały, nawet gdy jest to bardzo niebezpieczne? Napisz rozprawkę. Odwołaj się do wybranej lektury obowiązkowej oraz do innego utworu literackiego.",
 lek:["kamienie","reduta","quovadis"],
 lnk:["Jestem przekonany, że","Po pierwsze,","Dowodem na to są","Kolejnym argumentem jest to, że","Potwierdza to","Ponadto","Podsumowując,"],
 paras:[
  {k:"Wstęp i teza", s:["Ideały to wartości, w które wierzymy najmocniej: wolność, prawda, wiara czy przyjaźń.","Walka o nie często wymaga odwagi, a czasem nawet ryzykowania życia.","Jestem przekonany, że warto walczyć o swoje ideały, nawet gdy jest to niebezpieczne, ponieważ bez nich życie traci sens.","Przemawiają za tym przykłady z literatury."],
   t:[["Które zdanie jest tezą?",2]],
   n:"Pierwsze zdanie wyjaśnia trudne słowo z tematu („ideały”) i podaje przykłady. „Jestem przekonany, że…” to inny sposób na wprowadzenie tezy – warto zmieniać zwroty."},
  {k:"Argument 1 + lektura obowiązkowa", s:["Po pierwsze, walka o ideały nadaje sens nawet najtrudniejszemu życiu.","Dowodem na to są bohaterowie „Kamieni na szaniec” Aleksandra Kamińskiego.","Rudy, Alek i Zośka byli młodymi harcerzami, którzy w okupowanej Warszawie mogli po prostu się ukrywać i przeczekać wojnę.","Wybrali jednak walkę w Szarych Szeregach: od małego sabotażu, takiego jak zdjęcie niemieckiej tablicy z pomnika Kopernika, po akcję pod Arsenałem.","Wszyscy trzej zginęli, ale do końca żyli zgodnie z harcerskimi wartościami: braterstwem, odwagą i służbą Polsce.","Ich życie było krótkie, ale miało ogromną wartość."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie pokazuje, że walka była ich wyborem?",3]],
   n:"Zdanie „mogli po prostu się ukrywać” jest kluczowe: pokazuje, że bohaterowie WYBRALI walkę. Bez niego przykład słabiej dowodziłby argumentu."},
  {k:"Argument 2 + inny utwór", s:["Kolejnym argumentem jest to, że ofiara poniesiona dla ideałów inspiruje innych.","Potwierdza to wiersz Adama Mickiewicza „Reduta Ordona”.","Żołnierze broniący reduty w czasie powstania listopadowego walczyli z ogromną armią rosyjską, choć wiedzieli, że nie mają szans.","Gdy wróg wdarł się do środka, Ordon wysadził redutę, by nie oddać jej w ręce najeźdźcy.","Ten czyn sprawił, że reduta stała się symbolem polskiej odwagi i do dziś przypomina, że wolność jest warta najwyższej ceny."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",4]],
   n:"Inny utwór to tu wiersz – to też się liczy. Argument 2 mówi o czymś innym niż argument 1: nie o sensie życia bohaterów, ale o wpływie ich ofiary na innych."},
  {k:"Argument 3", s:["Ponadto wierność ideałom bywa silniejsza niż strach przed śmiercią.","W powieści Henryka Sienkiewicza „Quo vadis” pierwsi chrześcijanie byli prześladowani przez cesarza Nerona.","Ginęli na arenie, ale nie wyrzekli się swojej wiary, a ich postawa poruszyła wielu Rzymian.","Nawet Winicjusz, dumny rzymski patrycjusz, pod wpływem Ligii i chrześcijan zmienił swoje życie.","Ich śmierć nie poszła więc na marne."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",4]],
   n:"Krótki wniosek („nie poszła na marne”) łączy ten argument z tezą: walka o ideały ma sens."},
  {k:"Zakończenie", s:["Podsumowując, uważam, że o swoje ideały warto walczyć, nawet gdy grozi to niebezpieczeństwem.","Harcerze z Szarych Szeregów, obrońcy reduty i pierwsi chrześcijanie pokazują, że takie poświęcenie ma sens i inspiruje kolejne pokolenia.","Dziś na szczęście rzadko musimy ryzykować życie, ale wciąż możemy bronić prawdy i stawać w obronie słabszych – to także walka o ideały."],
   t:[["Które zdanie łączy temat z życiem współczesnego ucznia?",2]],
   n:"Ostatnie zdanie łączy temat z dzisiejszym życiem. Taka refleksja jest dobrze oceniana i łatwo ją przenieść do innych tematów."}
 ],
 ex:[
  ["Dlaczego w argumencie 1 jest wzmianka, że harcerze „mogli po prostu się ukrywać”?","Bo to pokazuje, że walka była ich wyborem. Gdyby nie mieli wyjścia, przykład nie dowodziłby, że świadomie poświęcili się dla ideałów."],
  ["Czym argument 2 różni się od argumentu 1?","Argument 1 mówi o sensie życia samych bohaterów. Argument 2 mówi o tym, co ich ofiara daje innym – inspiruje kolejne pokolenia."],
  ["Co dodaje ostatnie zdanie zakończenia?","Łączy temat z życiem współczesnego ucznia: dziś walka o ideały to np. mówienie prawdy i obrona słabszych. To własna refleksja, a nie powtórzenie tezy."]
 ],
 plan:["Wstęp: czym są ideały → teza: warto o nie walczyć mimo niebezpieczeństwa","Argument 1: walka nadaje życiu sens → Rudy, Alek, Zośka („Kamienie na szaniec”)","Argument 2: ofiara inspiruje innych → Ordon („Reduta Ordona”)","Argument 3: wierność silniejsza niż strach → chrześcijanie, Winicjusz („Quo vadis”)","Zakończenie: teza + walka o ideały dziś"],
 twin:{t:"T10", h:"Zamień rozprawkę w przemówienie: dodaj zwrot do słuchaczy, pytania retoryczne, apel i „Dziękuję za uwagę”. Temat mówi o CODZIENNYCH działaniach, więc obok „Kamieni na szaniec” daj spokojniejszy przykład, np. Skawińskiego z „Latarnika” albo uczniów z „Syzyfowych prac”."}
},
{
 id:"W6", form:"rozprawka", short:"Samotność",
 topic:"Czy samotność może zmienić człowieka? Napisz rozprawkę. Odwołaj się do wybranej lektury obowiązkowej oraz do innego utworu literackiego.",
 lek:["latarnik","wigilia","ksiaze"],
 lnk:["Uważam, że","Po pierwsze,","Przykładem jest","Kolejnym argumentem jest to, że","Świadczy o tym","Ponadto","Podsumowując,","Moim zdaniem"],
 paras:[
  {k:"Wstęp i teza", s:["Samotność kojarzy się zwykle ze smutkiem i pustką.","Czasem jednak to właśnie w samotności człowiek zaczyna lepiej rozumieć siebie i świat.","Uważam, że samotność może zmienić człowieka – na gorsze, ale także na lepsze.","Przekonują mnie o tym losy bohaterów literackich."],
   t:[["Które zdanie jest tezą?",2]],
   n:"Teza ma dwie strony („na gorsze, ale także na lepsze”). Dzięki temu pasują do niej przykłady pozytywne i negatywne."},
  {k:"Argument 1 + lektura obowiązkowa", s:["Po pierwsze, samotność może sprawić, że człowiek odkryje, co jest dla niego najważniejsze.","Przykładem jest Skawiński, bohater noweli Henryka Sienkiewicza „Latarnik”.","Stary tułacz, który przez wiele lat walczył i pracował w różnych krajach, znalazł wreszcie spokój jako latarnik na samotnej wysepce w Aspinwall.","Kiedy dostał paczkę z polską książką, „Panem Tadeuszem”, przeczytał ją z ogromnym wzruszeniem i poczuł, jak bardzo tęskni za ojczyzną.","Zaczytany zapomniał zapalić latarnię i stracił pracę, ale odzyskał coś cenniejszego – świadomość, kim naprawdę jest.","Samotność przygotowała go na to przeżycie."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie pokazuje, co bohater zyskał?",4]],
   n:"Zdanie z kontrastem („stracił… ale odzyskał…”) pokazuje sens przykładu. To lepsze niż samo opowiedzenie, co się stało."},
  {k:"Argument 2 + inny utwór", s:["Kolejnym argumentem jest to, że samotność może też zniszczyć człowieka, jeśli sam ją wybierze.","Świadczy o tym postać Ebenezera Scrooge’a z „Opowieści wigilijnej” Charlesa Dickensa.","Scrooge odepchnął od siebie wszystkich, nawet siostrzeńca, który co roku zapraszał go na święta.","W samotności stał się zimny, skąpy i obojętny na cudzą biedę.","Dopiero duchy pokazały mu, że jeśli się nie zmieni, umrze sam i nikt nie będzie go żałował.","Samotność z wyboru zmieniła go więc na gorsze."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",5]],
   n:"Ta sama lektura może służyć różnym tematom. Scrooge pojawia się w kilku wzorach – za każdym razem z innej strony (chciwość, przemiana, samotność)."},
  {k:"Argument 3", s:["Ponadto samotna wędrówka może nauczyć mądrości.","Mały Książę z utworu Antoine’a de Saint-Exupéry’ego opuścił swoją planetę i różę, a podczas podróży spotkał wielu samotnych dorosłych.","Dopiero dzięki rozmowie z lisem zrozumiał, że jego róża jest wyjątkowa, bo poświęcił jej czas.","Samotność i tęsknota pomogły mu docenić miłość i przyjaźń."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",3]],
   n:"Krótki trzeci argument z kolejnej lektury. Cztery zdania wystarczą."},
  {k:"Zakończenie", s:["Podsumowując, samotność rzeczywiście zmienia człowieka.","Skawińskiemu i Małemu Księciu pomogła zrozumieć, co jest najważniejsze, a Scrooge’a uczyniła nieczułym.","Moim zdaniem wszystko zależy od tego, czy samotność jest czasem na zastanowienie, czy ucieczką od innych ludzi."],
   t:[["Które zdanie zawiera własny wniosek piszącego?",2]],
   n:"Ostatnie zdanie nie powtarza tezy, tylko ją pogłębia: podaje warunek, od którego zależy, czy samotność zmienia na lepsze, czy na gorsze."}
 ],
 ex:[
  ["Dlaczego teza mówi „na gorsze, ale także na lepsze”?","Bo przykłady pokazują obie możliwości: Skawiński i Mały Książę zmieniają się na lepsze, a Scrooge na gorsze. Teza musi pasować do wszystkich argumentów."],
  ["Co Skawiński stracił, a co zyskał? Jak to wiąże się z tezą?","Stracił pracę, ale odzyskał poczucie, że jest Polakiem i ma ojczyznę. To dowodzi, że samotność przygotowała go do ważnej przemiany."],
  ["Jaką myśl dodaje zakończenie?","Rozróżnienie: samotność jako czas na zastanowienie (zmienia na lepsze) i jako ucieczka od ludzi (zmienia na gorsze). To własny wniosek, a nie powtórzenie tezy."]
 ],
 plan:["Wstęp: samotność = smutek? → teza: zmienia na gorsze i na lepsze","Argument 1: pomaga odkryć, co ważne → Skawiński i „Pan Tadeusz” („Latarnik”)","Argument 2: samotność z wyboru niszczy → Scrooge („Opowieść wigilijna”)","Argument 3: samotna wędrówka uczy → Mały Książę i lis","Zakończenie: zależy, czy to czas na myślenie, czy ucieczka"],
 twin:{t:"T9", h:"Skawiński z „Latarnika” pasuje idealnie – ale teraz najważniejsze jest to, że zmieniła go książka. Drugi przykład: recytacja „Reduty Ordona” w „Syzyfowych pracach”, która obudziła patriotyzm Marcina Borowicza."}
},
{
 id:"W7", form:"przemówienie", short:"Przyjaciel w trudnych chwilach",
 topic:"Napisz przemówienie, w którym przekonasz kolegów i koleżanki, że prawdziwego przyjaciela poznaje się w trudnych chwilach. Odwołaj się do wybranej lektury obowiązkowej oraz do innego utworu literackiego.",
 lek:["kamienie","hobbit","ksiaze"],
 lnk:["Drogie Koleżanki i Drodzy Koledzy!","Chciałbym przekonać was, że","Po pierwsze,","Pomyślcie o","Po drugie,","Weźmy przykład","Po trzecie,","Przypomnijcie sobie","Drodzy przyjaciele!","apeluję do was:","Dziękuję za uwagę."],
 paras:[
  {k:"Zwrot do słuchaczy i teza", s:["Drogie Koleżanki i Drodzy Koledzy!","Wszyscy mamy wielu znajomych – w szkole, na treningach, w internecie.","Ale czy wiemy, którzy z nich są naszymi prawdziwymi przyjaciółmi?","Chciałbym przekonać was, że prawdziwego przyjaciela poznaje się dopiero w trudnych chwilach."],
   t:[["Które zdanie jest zwrotem do słuchaczy?",0],["Które zdanie jest tezą?",3]],
   n:"Przemówienie zaczyna się od zwrotu do słuchaczy. Pytanie retoryczne angażuje publiczność. Teza wprowadzona słowami „Chciałbym przekonać was, że…”."},
  {k:"Argument 1 + lektura obowiązkowa", s:["Po pierwsze, przyjaciel nie zostawia nas w niebezpieczeństwie.","Pomyślcie o bohaterach „Kamieni na szaniec” Aleksandra Kamińskiego.","Kiedy gestapo aresztowało Rudego, jego przyjaciele mogli się ukryć i zadbać o własne bezpieczeństwo.","Zamiast tego Zośka i Alek zorganizowali akcję pod Arsenałem, by go odbić, choć wiedzieli, że mogą zginąć.","Czy można wyobrazić sobie większy dowód przyjaźni?","Ich przyjaźń sprawdziła się właśnie wtedy, gdy była najbardziej potrzebna."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest pytaniem retorycznym?",4]],
   n:"Jak w rozprawce: argument → przykład → wniosek. Różnica: zwroty do słuchaczy („Pomyślcie o…”) i pytanie retoryczne w środku akapitu."},
  {k:"Argument 2 + inny utwór", s:["Po drugie, przyjaciel pomaga nawet wtedy, gdy sam niewiele może.","Weźmy przykład Bilba Bagginsa z „Hobbita” J.R.R. Tolkiena.","Mały hobbit nie był silnym wojownikiem, a krasnoludy na początku traktowały go z lekceważeniem.","Kiedy jednak wpadły w sieci olbrzymich pająków w Mrocznej Puszczy, a potem trafiły do lochów króla elfów, to właśnie Bilbo je uratował – sprytem i odwagą.","Przyjaźń nie polega na sile, tylko na tym, że jesteśmy obok, gdy ktoś nas potrzebuje."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",4]],
   n:"Dwa konkretne wydarzenia z lektury (pająki, lochy elfów) w jednym zdaniu – zwięźle, bez streszczania."},
  {k:"Argument 3", s:["Po trzecie, w trudnych chwilach przyjaźń daje siłę, by się nie poddać.","Przypomnijcie sobie „Małego Księcia” Antoine’a de Saint-Exupéry’ego.","Pilot, którego samolot rozbił się na Saharze, został prawie bez wody i był bliski rozpaczy.","Mały Książę nie zostawił go jednak samego – razem wyruszyli na poszukiwanie studni i ją znaleźli.","Gdyby nie przyjaźń, pilot pewnie straciłby nadzieję."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",4]],
   n:"„Po pierwsze / Po drugie / Po trzecie” – w przemówieniu wyraźne numerowanie pomaga słuchaczom śledzić tok myśli."},
  {k:"Apel i podziękowanie", s:["Drodzy przyjaciele!","Łatwo być kolegą, gdy wszystko idzie dobrze.","Prawdziwa przyjaźń zaczyna się wtedy, gdy ktoś potrzebuje pomocy.","Dlatego apeluję do was: bądźcie przy swoich przyjaciołach nie tylko w dobrych chwilach, ale przede wszystkim wtedy, gdy jest im ciężko!","Dziękuję za uwagę."],
   t:[["Które zdanie jest apelem?",3]],
   n:"Zakończenie przemówienia: ponowny zwrot do słuchaczy, krótkie podsumowanie, apel z wykrzyknieniem i „Dziękuję za uwagę”. Bez tych elementów praca traci punkty za formę."}
 ],
 ex:[
  ["Wymień trzy środki retoryczne z tego przemówienia i podaj przykłady.","Zwrot do słuchaczy („Drogie Koleżanki i Drodzy Koledzy!”), pytanie retoryczne („Czy można wyobrazić sobie większy dowód przyjaźni?”), apel („apeluję do was: bądźcie…”)."],
  ["Czym przemówienie różni się od rozprawki, skoro oba mają tezę i argumenty?","Przemówienie zwraca się wprost do słuchaczy, używa pytań retorycznych, wykrzyknień i apelu, kończy się podziękowaniem. Rozprawka jest pisana do czytelnika i nie ma tych elementów."],
  ["Dlaczego przykład z Bilbem pasuje do argumentu „przyjaciel pomaga, nawet gdy sam niewiele może”?","Bo Bilbo był słaby i lekceważony, a mimo to uratował krasnoludy z pajęczych sieci i z lochów elfów – sprytem i odwagą, a nie siłą."]
 ],
 plan:["Zwrot do słuchaczy, pytanie retoryczne → teza: przyjaciela poznaje się w trudnych chwilach","Po pierwsze: nie zostawia w niebezpieczeństwie → akcja pod Arsenałem („Kamienie na szaniec”)","Po drugie: pomaga, choć sam niewiele może → Bilbo ratuje krasnoludy („Hobbit”)","Po trzecie: daje siłę, by się nie poddać → pilot i Mały Książę szukają studni","Apel + „Dziękuję za uwagę”"],
 twin:{t:"T2", h:"Ta sama budowa: zwrot, teza, trzy argumenty („Pomyślcie o…”, „Weźmy przykład…”, „Przypomnijcie sobie…”), apel, podziękowanie. Pasują: Mirmił z „Kajka i Kokosza”, Bilbo, Adaś z „Akademii Pana Kleksa”."}
},
{
 id:"W8", form:"przemówienie", short:"Po co znać historię",
 topic:"Napisz przemówienie, w którym przekonasz słuchaczy, że warto znać historię własnego kraju. Odwołaj się do wybranej lektury obowiązkowej oraz do innego tekstu kultury.",
 lek:["syzyf","tadeusz","kamienie"],
 lnk:["Szanowni Nauczyciele, Drogie Koleżanki i Drodzy Koledzy!","Dziś chcę was przekonać, że","Po pierwsze,","Pomyślcie o","Po drugie,","Weźmy","Wreszcie","Przypomnijcie sobie","Drodzy słuchacze!","Apeluję więc do was:","Dziękuję za uwagę."],
 paras:[
  {k:"Zwrot do słuchaczy i teza", s:["Szanowni Nauczyciele, Drogie Koleżanki i Drodzy Koledzy!","Często słyszę, że historia to nudne daty, które trzeba wkuć przed sprawdzianem.","Dziś chcę was przekonać, że znajomość historii własnego kraju jest potrzebna każdemu z nas, bo pomaga zrozumieć, kim jesteśmy."],
   t:[["Które zdanie jest zwrotem do słuchaczy?",0],["Które zdanie jest tezą?",2]],
   n:"Oficjalny zwrot, bo słuchają też nauczyciele. Mówca przywołuje popularną opinię („nudne daty”), z którą się nie zgadza – dzięki temu teza brzmi wyraźniej."},
  {k:"Argument 1 + lektura obowiązkowa", s:["Po pierwsze, historia buduje poczucie wspólnoty.","Pomyślcie o uczniach z „Syzyfowych prac” Stefana Żeromskiego.","Szkoła w Klerykowie miała zrobić z nich Rosjan – nie wolno było w niej nawet rozmawiać po polsku.","Wszystko zmieniło się, gdy Bernard Zygier wyrecytował na lekcji „Redutę Ordona”, wiersz o polskiej historii.","Marcin Borowicz i jego koledzy poczuli wtedy, że są Polakami i łączy ich wspólna przeszłość.","Czy to nie dowód, że pamięć o historii daje siłę?"],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest pytaniem retorycznym?",5]],
   n:"Akapit kończy się pytaniem retorycznym zamiast zwykłego wniosku. W przemówieniu to dobry sposób, by zaangażować słuchaczy."},
  {k:"Argument 2 + inny tekst kultury", s:["Po drugie, dzięki historii lepiej rozumiemy wartości, które przetrwały do dziś.","Weźmy „Pana Tadeusza” Adama Mickiewicza.","Poeta pisał go na emigracji, kiedy Polski nie było na mapie, aby przypomnieć rodakom o ich tradycjach, obyczajach i marzeniu o wolności.","Dlatego Inwokacja zaczyna się od słów „Litwo! Ojczyzno moja!”.","Czytając tę epopeję, poznajemy dawną Polskę i rozumiemy, skąd biorą się nasze zwyczaje."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",4]],
   n:"Kontekst historyczny (emigracja, brak Polski na mapie) to wiedza o lekturze, która podnosi ocenę za kompetencje literackie i kulturowe."},
  {k:"Argument 3", s:["Wreszcie historia uczy nas odwagi i odpowiedzialności.","Przypomnijcie sobie harcerzy z „Kamieni na szaniec” Aleksandra Kamińskiego.","Rudy, Alek i Zośka byli niewiele starsi od nas, gdy zaczęli walczyć o wolną Polskę.","Ich historia pokazuje, że młodzi ludzie potrafią zrobić coś wielkiego dla innych."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",3]],
   n:"„Niewiele starsi od nas” – mówca łączy przykład ze słuchaczami. To typowy zabieg przemówienia."},
  {k:"Apel i podziękowanie", s:["Drodzy słuchacze!","Historia nie jest tylko zbiorem dat.","To opowieść o ludziach, którzy przed nami kochali ten kraj i walczyli o niego.","Apeluję więc do was: czytajcie, pytajcie dziadków o dawne czasy, odwiedzajcie muzea!","Poznając przeszłość, lepiej zrozumiecie siebie.","Dziękuję za uwagę."],
   t:[["Które zdanie jest apelem?",3]],
   n:"Zakończenie wraca do zdania ze wstępu („nudne daty” → „nie jest tylko zbiorem dat”). Taka klamra to dobra kompozycja."}
 ],
 ex:[
  ["Dlaczego wstęp przywołuje opinię „historia to nudne daty”?","To popularna opinia, z którą mówca się nie zgadza. Dzięki temu teza brzmi wyraźniej, a słuchacze od razu wiedzą, z czym mówca polemizuje."],
  ["Jak przykład z „Syzyfowych prac” dowodzi, że historia buduje wspólnotę?","Uczniowie, którym odbierano polskość, po usłyszeniu wiersza o polskiej historii poczuli, że są Polakami i coś ich łączy."],
  ["Co to jest klamra kompozycyjna i gdzie jest w tym przemówieniu?","To powtórzenie motywu ze wstępu w zakończeniu. Tu: wstęp – „historia to nudne daty”, zakończenie – „historia nie jest tylko zbiorem dat”."]
 ],
 plan:["Oficjalny zwrot; opinia „historia to nudne daty” → teza: historia pomaga zrozumieć, kim jesteśmy","Po pierwsze: buduje wspólnotę → recytacja „Reduty Ordona” („Syzyfowe prace”)","Po drugie: pokazuje wartości → „Pan Tadeusz” pisany na emigracji, Inwokacja","Wreszcie: uczy odwagi → harcerze („Kamienie na szaniec”)","Klamra, apel, „Dziękuję za uwagę”"],
 twin:{t:"T7", h:"Ta sama budowa przemówienia, inny temat. Pasuje Papkin z „Zemsty”, który udaje wielkiego rycerza, a okazuje się tchórzem, oraz bohater „Artysty” Mrożka (zajrzyj do karty lektury). Pamiętaj o klamrze, apelu i „Dziękuję za uwagę”."}
},
{
 id:"W9", form:"przemówienie", short:"Porażka a sukces",
 topic:"Napisz przemówienie, w którym przekonasz rówieśników, że porażka może być początkiem sukcesu. Odwołaj się do wybranej lektury obowiązkowej oraz do innego tekstu kultury.",
 lek:["kleks","kajko"],
 lnk:["Drodzy Koledzy i Koleżanki!","Chcę was dziś przekonać, że","Po pierwsze,","Pomyślcie o","Po drugie,","Przypomnijcie sobie","Wreszcie spójrzmy","Drodzy przyjaciele!","Apeluję do was:","Dziękuję za uwagę."],
 paras:[
  {k:"Zwrot do słuchaczy i teza", s:["Drodzy Koledzy i Koleżanki!","Kto z was nigdy nie dostał jedynki, nie przegrał meczu albo nie pomylił się na występie?","Myślę, że nikt.","Chcę was dziś przekonać, że porażka nie jest końcem świata, a często bywa początkiem sukcesu."],
   t:[["Które zdanie jest pytaniem retorycznym?",1],["Które zdanie jest tezą?",3]],
   n:"Pytanie retoryczne odwołuje się do doświadczeń słuchaczy. Krótka odpowiedź „Myślę, że nikt.” tworzy rytm i przyciąga uwagę."},
  {k:"Argument 1 + lektura obowiązkowa", s:["Po pierwsze, porażka może pokazać, że potrzebujemy innej drogi.","Pomyślcie o Adasiu Niezgódce z „Akademii Pana Kleksa” Jana Brzechwy.","W zwykłej szkole nie radził sobie z nauką i uważano go za słabego ucznia.","Dopiero w Akademii, gdzie pan Kleks uczył przez wyobraźnię i zabawę, Adaś odkrył swoje talenty.","Jego wcześniejsze niepowodzenia nie oznaczały, że jest gorszy – po prostu potrzebował innego sposobu nauki."],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest wnioskiem?",4]],
   n:"Wniosek mówi wprost, jak przykład dowodzi argumentu. To zdanie najczęściej gubią uczniowie – a bez niego przykład „wisi w powietrzu”."},
  {k:"Argument 2 + inny tekst kultury", s:["Po drugie, każdy upadek uczy czegoś nowego.","Przypomnijcie sobie komiks Janusza Christy „Kajko i Kokosz. Szkoła latania”.","Kasztelan Mirmił marzył o lataniu, ale nauka wcale nie szła mu łatwo – wiele razy spadał i lądował w najmniej odpowiednich miejscach.","Nie poddał się jednak, a przyjaciele pomagali mu próbować dalej.","Czy Mirmił poczułby smak lotu, gdyby zrezygnował po pierwszym upadku?"],
   t:[["Które zdanie jest argumentem?",0],["Które zdanie jest pytaniem retorycznym?",4]],
   n:"Komiks to też lektura obowiązkowa i tekst kultury. Pytanie retoryczne zastępuje tu wniosek – słuchacze sami dopowiadają odpowiedź."},
  {k:"Argument 3 – przykład z życia", s:["Wreszcie spójrzmy na prawdziwe życie.","Thomas Edison, wynalazca żarówki, przeprowadził setki nieudanych prób, zanim mu się udało.","Podobno mówił, że wcale nie poniósł porażki, tylko znalazł wiele sposobów, które nie działają.","Dzięki takiemu podejściu zmienił świat."],
   t:[["Które zdanie wprowadza przykład spoza literatury?",0]],
   n:"Przykład z historii lub życia może być trzecim argumentem, ale nigdy nie zastąpi lektury obowiązkowej. Słowo „podobno” jest uczciwe: nie mamy pewności, że Edison dokładnie tak powiedział."},
  {k:"Apel i podziękowanie", s:["Drodzy przyjaciele!","Nie bójmy się porażek.","Adaś, Mirmił i Edison pokazują, że niepowodzenie to często pierwszy krok do sukcesu.","Apeluję do was: kiedy następnym razem coś wam nie wyjdzie, nie mówcie „nie umiem”, tylko „jeszcze nie umiem”!","Dziękuję za uwagę."],
   t:[["Które zdanie jest apelem?",3]],
   n:"Apel jest konkretny – podaje słuchaczom zdanie, które mogą zastosować. Konkretny apel przekonuje lepiej niż ogólne „bądźcie wytrwali”."}
 ],
 ex:[
  ["Po co mówca pyta „Kto z was nigdy nie dostał jedynki…?”","To pytanie retoryczne. Angażuje słuchaczy i pokazuje, że temat dotyczy każdego z nich, więc chętniej słuchają dalej."],
  ["Czy przykład z Edisonem wystarczyłby zamiast lektury? Dlaczego?","Nie. Na egzaminie trzeba odwołać się do lektury obowiązkowej – bez niej praca dostaje 0 pkt. Przykład z życia może być tylko dodatkowym argumentem."],
  ["Jak argument z Mirmiłem różni się od argumentu z Adasiem?","Adaś pokazuje, że porażka może wskazać inną drogę. Mirmił pokazuje, że trzeba próbować dalej, bo każdy upadek czegoś uczy."]
 ],
 plan:["Zwrot, pytanie retoryczne o jedynki i przegrane → teza: porażka może być początkiem sukcesu","Po pierwsze: porażka wskazuje inną drogę → Adaś („Akademia Pana Kleksa”)","Po drugie: upadek uczy → Mirmił uczy się latać („Kajko i Kokosz”)","Wreszcie: przykład z życia → Edison","Apel „jeszcze nie umiem” + „Dziękuję za uwagę”"],
 twin:{t:"T12", h:"Ta sama budowa przemówienia. Pasują: Kajko, który sprytem pokonuje Zbójcerzy, Bilbo w zagadkach z Gollumem („Hobbit”), harcerze z „Kamieni na szaniec” i ich pomysłowy mały sabotaż."}
},
{
 id:"W10", form:"opowiadanie", short:"Lekcja u pana Kleksa",
 topic:"Napisz opowiadanie o lekcji w Akademii Pana Kleksa, podczas której coś poszło nie tak. Uwzględnij dialog. Twoja praca powinna świadczyć o dobrej znajomości lektury.",
 lek:["kleks"],
 lnk:["Tego ranka","Po chwili","Nagle","Serce zabiło mi mocniej","Wtedy","Kiedy je otworzyłem","Zapadła cisza.","Od tamtej pory"],
 paras:[
  {k:"Wstęp: kto, gdzie, kiedy", s:["Nazywam się Antek i od tygodnia jestem uczniem Akademii Pana Kleksa.","Przyjęto mnie tylko dlatego, że moje imię zaczyna się na literę A – tak samo jak imiona wszystkich chłopców w tej niezwykłej szkole.","Myślałem, że po siedmiu dniach nic mnie już nie zdziwi.","Myliłem się."],
   t:[["Które zdanie pokazuje znajomość lektury?",1]],
   n:"Pierwsze zdania mówią, kto, gdzie i kiedy. Szczegół o literze A to dowód znajomości lektury bez streszczania. Krótkie „Myliłem się.” buduje napięcie."},
  {k:"Zawiązanie akcji", s:["Tego ranka pan Kleks zaprowadził nas do klasy, w której na ławkach leżały czyste kartki i kałamarze.","– Dziś lekcja kleksografii – oznajmił, gładząc swoją bujną brodę.","– Z każdego kleksa wyczarujecie wierszyk albo obrazek.","Nie mogłem się doczekać, więc chlapnąłem na kartkę o wiele za dużo atramentu."],
   t:[["Które zdanie rozpoczyna kłopoty (zawiązanie akcji)?",3]],
   n:"Dialog: każda wypowiedź od nowej linii i od myślnika (–). Słowa narratora oddzielone myślnikiem: „– Dziś lekcja kleksografii – oznajmił…”. Kleksografia to prawdziwy przedmiot z lektury."},
  {k:"Rozwój akcji", s:["Plama zaczęła się poruszać.","Najpierw wyrosły jej cienkie nóżki, potem ogonek, aż wreszcie z kartki zeskoczył mały, czarny kleksik i pobiegł po ławkach, zostawiając za sobą ślady atramentu.","Za nim ruszyły kleksy innych chłopców.","Po chwili całe stado plam biegało po ścianach i suficie.","– …kaj! …kaj! – wołał szpak Mateusz, który zawsze wymawiał tylko końcówki wyrazów.","Domyśliłem się, że chce powiedzieć „uciekaj”."],
   t:[["Które zdanie najlepiej dowodzi znajomości lektury?",4]],
   n:"Szpak Mateusz mówi tak jak w lekturze – samymi końcówkami wyrazów. Taki szczegół jest wart więcej niż streszczenie całej książki."},
  {k:"Punkt kulminacyjny", s:["Nagle kleksy zbiły się w jedną ogromną, czarną chmurę, która zawisła nad głową pana Kleksa.","Serce zabiło mi mocniej – przecież to wszystko przez moją nieostrożność!","Wtedy przypomniałem sobie, czego pan Kleks uczył nas od pierwszego dnia: w Akademii najważniejsza jest wyobraźnia.","Zamknąłem oczy i wyobraziłem sobie wielką bibułę.","Kiedy je otworzyłem, nad klasą unosiła się puszysta, różowa bibuła, która jednym ruchem wchłonęła całą chmurę."],
   t:[["Które zdanie rozpoczyna punkt kulminacyjny?",0]],
   n:"Punkt kulminacyjny musi być wyraźny: „Nagle…”, rosnące napięcie, emocje narratora („Serce zabiło mi mocniej”). Rozwiązanie wynika z przesłania lektury – wyobraźni."},
  {k:"Zakończenie z puentą", s:["Zapadła cisza.","Pan Kleks spojrzał na mnie, potem na bibułę, i uśmiechnął się pod wąsem.","– Brawo, Antku – powiedział. – Właśnie zdałeś najtrudniejszy egzamin w tej Akademii.","Od tamtej pory już nigdy nie lekceważę kleksów.","Wiem jednak, że nawet z największego bałaganu może wyjść coś dobrego, jeśli tylko użyje się wyobraźni."],
   t:[["Które zdanie jest puentą (refleksją)?",4]],
   n:"Zakończenie rozwiązuje akcję i dodaje puentę. Narracja pierwszoosobowa (ja) konsekwentnie od początku do końca."}
 ],
 ex:[
  ["Dlaczego narrator ma na imię Antek, a nie np. Kuba?","Bo do Akademii przyjmowano tylko chłopców o imionach na literę A. Taki szczegół pokazuje egzaminatorowi znajomość lektury."],
  ["Wskaż punkt kulminacyjny i wyjaśnij, po czym go poznałeś.","To moment, gdy kleksy tworzą chmurę nad głową pana Kleksa. Zaczyna go słowo „Nagle”, rośnie napięcie, a narrator czuje strach („Serce zabiło mi mocniej”)."],
  ["Jak zapisano dialog? Podaj dwie zasady.","Każda wypowiedź zaczyna się od nowej linii i od myślnika (–). Słowa narratora oddziela się od wypowiedzi myślnikiem, np. „– Brawo, Antku – powiedział.”"]
 ],
 plan:["Wstęp: Antek, nowy uczeń Akademii (imię na A)","Zawiązanie akcji: lekcja kleksografii, za dużo atramentu","Rozwój akcji: kleksy ożywają, szpak Mateusz ostrzega","Punkt kulminacyjny: chmura nad panem Kleksem → ratunek dzięki wyobraźni","Zakończenie: pochwała i puenta o wyobraźni"],
 twin:{t:"T13", h:"Ta sama budowa: wstęp „kto, gdzie, kiedy”, wydarzenie, rozwój z dialogiem, wyraźny punkt kulminacyjny („Nagle…”), zakończenie z puentą. Wpleć 2–3 szczegóły z lektury, ale jej nie streszczaj."}
},
{
 id:"W11", form:"opowiadanie", short:"Mały Książę na osiedlu",
 topic:"Napisz opowiadanie o spotkaniu z Małym Księciem, który odwiedza twoje osiedle i zadaje pytania o świat dorosłych. Twoja praca powinna świadczyć o dobrej znajomości lektury.",
 lek:["ksiaze"],
 lnk:["Był zwykły wtorek","Od razu go poznałem.","Potem","Nagle","Następnego dnia","Od tamtego wieczoru"],
 paras:[
  {k:"Wstęp: kto, gdzie, kiedy", s:["Był zwykły wtorek pod koniec października.","Wracałem z treningu przez puste boisko za blokiem, kiedy zauważyłem chłopca w długim płaszczu i z szalikiem powiewającym na wietrze, choć wcale nie wiało.","Miał złote włosy i patrzył w niebo tak, jakby czegoś tam szukał."],
   t:[["Które zdanie zawiera szczegóły, po których rozpoznajemy bohatera lektury?",1]],
   n:"Czytelnik rozpoznaje bohatera po wyglądzie, zanim padnie jego imię. To zaciekawia i pokazuje znajomość lektury."},
  {k:"Zawiązanie akcji", s:["– Narysuj mi baranka – poprosił, gdy podszedłem bliżej.","Od razu go poznałem.","To był Mały Książę z planety B-612, ten sam, o którym czytałem w szkole.","Usiedliśmy na ławce, a ja narysowałem pudełko z dziurkami.","– Baranek jest w środku – wyjaśniłem.","Książę uśmiechnął się, jakby dokładnie tego się spodziewał."],
   t:[["Które zdanie nawiązuje do znanej sceny z lektury?",3]],
   n:"Pudełko z barankiem to nawiązanie do sceny z lektury, a nie jej przepisanie – narrator robi to, co kiedyś pilot."},
  {k:"Rozwój akcji", s:["Potem zaczął zadawać pytania.","Pytał, dlaczego ludzie na przystanku patrzą w telefony zamiast na siebie i po co dorośli liczą pieniądze tak długo jak bankier, który liczył gwiazdy.","Próbowałem tłumaczyć, że dorośli mają ważne sprawy, ale sam słyszałem, że brzmi to nieprzekonująco.","– Wszyscy dorośli byli kiedyś dziećmi – powiedział cicho. – Ale niewielu z nich o tym pamięta."],
   t:[["Które zdanie realizuje polecenie z tematu (pytania o świat dorosłych)?",1]],
   n:"Temat wymaga pytań o świat dorosłych – tu są konkretne i współczesne (telefony). Porównanie z bankierem łączy je z lekturą."},
  {k:"Punkt kulminacyjny", s:["Nagle Książę wstał i spojrzał w górę.","– Muszę wracać – powiedział. – Moja róża jest sama, a ja jestem za nią odpowiedzialny.","Chciałem go zatrzymać i zapytać o tyle rzeczy, ale zanim zdążyłem otworzyć usta, zniknął w świetle latarni.","Na ławce zostało tylko moje pudełko z dziurkami."],
   t:[["Które zdanie rozpoczyna punkt kulminacyjny?",0]],
   n:"Kulminacja to nagłe rozstanie. Odpowiedzialność za różę to jedna z najważniejszych myśli lektury – wpleciona w dialog."},
  {k:"Zakończenie z puentą", s:["Następnego dnia, zamiast od razu sięgnąć po telefon, zadzwoniłem do dziadka i zapytałem, jak się czuje.","Rozmawialiśmy prawie godzinę.","Od tamtego wieczoru często patrzę w gwiazdy i myślę, że Mały Książę miał rację: najważniejsze jest niewidoczne dla oczu."],
   t:[["Które zdanie pokazuje, że spotkanie zmieniło narratora?",0]],
   n:"Zakończenie pokazuje przemianę narratora czynem (telefon do dziadka), a nie samym stwierdzeniem. Puenta to znane zdanie z lektury."}
 ],
 ex:[
  ["Wypisz trzy szczegóły, które dowodzą znajomości „Małego Księcia”.","Prośba „Narysuj mi baranka”, planeta B-612, bankier liczący gwiazdy, odpowiedzialność za różę, zdanie „najważniejsze jest niewidoczne dla oczu”. Wystarczą trzy z nich."],
  ["Dlaczego Książę pyta o ludzi patrzących w telefony?","Bo temat każe połączyć bohatera lektury z naszym światem. Telefony to dzisiejszy odpowiednik „poważnych spraw” dorosłych, które w lekturze dziwią Małego Księcia."],
  ["Jaką rolę pełni ostatni akapit?","Pokazuje, że spotkanie zmieniło narratora (zadzwonił do dziadka), i kończy się puentą, która łączy opowiadanie z przesłaniem lektury."]
 ],
 plan:["Wstęp: wtorek, boisko za blokiem, chłopiec o złotych włosach","Zawiązanie: „Narysuj mi baranka”, pudełko z dziurkami","Rozwój: pytania o telefony i dorosłych, bankier","Kulminacja: „Muszę wracać” – róża, odpowiedzialność, znika","Zakończenie: telefon do dziadka, „najważniejsze jest niewidoczne dla oczu”"],
 twin:{t:"T14", h:"Ta sama budowa, inny bohater: np. Cześnik z „Zemsty” albo Scrooge we współczesnej Warszawie. Niech bohater dziwi się dzisiejszemu światu tak jak Mały Książę – i zachowuje swoje cechy z lektury. Nie zapomnij o dialogu."}
},
{
 id:"W12", form:"opowiadanie", short:"Komiks z biblioteki",
 topic:"Napisz opowiadanie o tym, jak znaleziony w bibliotece komiks przeniósł cię do grodu Mirmiłowo. Uwzględnij dialog i przedmiot, który wpłynie na bieg wydarzeń.",
 lek:["kajko"],
 lnk:["tamtego piątku","w tej samej chwili","Kiedy odzyskałem równowagę","Okazało się, że","Wtedy","Nocą","Nagle","Rano","Do dziś"],
 paras:[
  {k:"Wstęp", s:["W szkolnej bibliotece zawsze panuje cisza, ale tamtego piątku wydarzyło się coś, czego nie zapomnę do końca życia.","Szukałem książki do referatu, gdy z najwyższej półki spadł mi na głowę stary, pożółkły komiks.","Na okładce widniał napis: „Kajko i Kokosz”."],
   t:[["Które zdanie ma zaciekawić czytelnika?",0]],
   n:"Pierwsze zdanie obiecuje niezwykłe wydarzenie – czytelnik chce czytać dalej."},
  {k:"Zawiązanie akcji", s:["Otworzyłem go i w tej samej chwili kadry zaczęły wirować mi przed oczami.","Kiedy odzyskałem równowagę, stałem przed drewnianą palisadą słowiańskiego grodu.","– Witaj w Mirmiłowie, wędrowcze! – zawołał niewysoki wojak z bystrymi oczami.","Obok niego stał potężny, rumiany wojownik, który właśnie kończył jeść pieczone udko.","Od razu wiedziałem, kim są: to Kajko i Kokosz!"],
   t:[["Które zdanie przenosi narratora do świata lektury?",1]],
   n:"Bohaterowie rozpoznawani po cechach z komiksu: Kajko – niewysoki i bystry, Kokosz – duży, silny i łakomy."},
  {k:"Rozwój akcji", s:["Okazało się, że trafiłem w samą porę.","Zbójcerze pod wodzą Hegemona znów szykowali napad na gród, a kasztelan Mirmił, zamiast myśleć o obronie, wciąż marzył tylko o lataniu.","– Potrzebujemy sprytu, nie siły – westchnął Kajko.","– A może jednak siły? – mruknął Kokosz, zaciskając pięści.","Wtedy przypomniałem sobie, co mam w plecaku: latarkę z mocną diodą."],
   t:[["Które zdanie wprowadza przedmiot, który wpłynie na akcję?",4]],
   n:"Przedmiot z tematu pojawia się przed kulminacją – czytelnik czeka, do czego się przyda. Dialog pokazuje charaktery: Kajko myśli, Kokosz chce się bić."},
  {k:"Punkt kulminacyjny", s:["Nocą Zbójcerze podkradli się pod bramę.","Nagle zapaliłem latarkę i skierowałem snop światła prosto na nich, a Kokosz zawył przeraźliwie jak upiór.","– Czary! Czarownica! – wrzasnął Hegemon i rzucił się do ucieczki, a za nim cała jego drużyna.","Kajko śmiał się tak bardzo, że aż usiadł na ziemi."],
   t:[["Które zdanie jest punktem kulminacyjnym?",1]],
   n:"Kulminacja z humorem pasuje do komiksu. Przedmiot z teraźniejszości (latarka) działa w świecie lektury jak czary."},
  {k:"Zakończenie z puentą", s:["Rano Mirmił wydał na moją cześć wielką ucztę.","Kiedy podniosłem kubek kompotu, by wznieść toast, wszystko znów zawirowało i znalazłem się w bibliotece z komiksem w rękach.","Na ostatniej stronie, w rogu kadru, ktoś narysował małą postać z latarką.","Do dziś nie wiem, czy to był sen.","Wiem jednak, że Kajko miał rację: spryt często wygrywa z siłą."],
   t:[["Które zdanie jest puentą?",4]],
   n:"Zakończenie zostawia tajemnicę (rysunek w kadrze) – to ciekawsze niż „i wtedy się obudziłem”. Puenta wraca do słów Kajka z rozwoju akcji."}
 ],
 ex:[
  ["Jakie elementy lektury wykorzystano w opowiadaniu?","Gród Mirmiłowo, Kajko (niewysoki i sprytny), Kokosz (silny i łakomy), Zbójcerze i Hegemon, marzenie Mirmiła o lataniu, kadry komiksu."],
  ["Po co w opowiadaniu jest latarka?","To niezwykły przedmiot, który zmienia bieg wydarzeń: dzięki niemu bohaterowie przestraszają Zbójcerzy. W wielu tematach egzaminacyjnych trzeba uwzględnić taki przedmiot."],
  ["Dlaczego zakończenie z rysunkiem w komiksie jest dobre?","Zostawia tajemnicę (sen czy prawda?) i łączy się z puentą. Takie zakończenie jest ciekawsze niż „i wtedy się obudziłem”."]
 ],
 plan:["Wstęp: cisza w bibliotece, komiks spada z półki","Zawiązanie: wirujące kadry → Mirmiłowo, Kajko i Kokosz","Rozwój: Zbójcerze szykują napad; „spryt, nie siła”; latarka w plecaku","Kulminacja: latarka + wycie Kokosza → Zbójcerze uciekają","Zakończenie: powrót, rysunek w kadrze, puenta o sprycie"],
 twin:{t:"T20", h:"Zachowaj budowę: zaskakujące wejście w świat lektury, dialog, przedmiot, kulminacja („Nagle…”), puenta. Teraz spotykają się bohaterowie dwóch lektur, np. Kajko i Bilbo – obaj niepozorni i sprytni."}
}
];

// Bank akapitów: argument → przykład → wniosek
const AKAPITY = [
 {id:"A1", l:"hobbit", m:"Odwaga", a:"Odwaga polega na działaniu mimo strachu.", e:"Bilbo Baggins z „Hobbita” J.R.R. Tolkiena bał się zejść do legowiska smoka Smauga, a mimo to sam ruszył ciemnym tunelem.", w:"To pokazuje, że prawdziwa odwaga rodzi się z pokonania własnego lęku."},
 {id:"A2", l:"hobbit", m:"Przemiana", a:"Przygoda może zmienić człowieka.", e:"Bilbo na początku „Hobbita” był domatorem, który nie lubił niespodzianek, a w czasie wyprawy stał się pomysłowym i odważnym towarzyszem krasnoludów.", w:"Trudności odkryły w nim cechy, o których sam nie wiedział."},
 {id:"A3", l:"hobbit", m:"Chciwość", a:"Chciwość niszczy przyjaźń.", e:"Thorin Dębowa Tarcza w „Hobbicie” po odzyskaniu skarbu nie chciał się nim podzielić i wypędził Bilba, który próbował zapobiec wojnie.", w:"Dopiero przed śmiercią zrozumiał, że przyjaźń jest cenniejsza od złota."},
 {id:"A4", l:"chlopcy", m:"Poświęcenie", a:"Prawdziwa przyjaźń wymaga poświęceń.", e:"Nemeczek z „Chłopców z Placu Broni” Ferenca Molnára, choć był ciężko chory, przybiegł bronić placu razem z kolegami.", w:"Dla wspólnej sprawy poświęcił zdrowie, a nawet życie."},
 {id:"A5", l:"chlopcy", m:"Odwaga", a:"Odwaga nie zależy od siły.", e:"Najmniejszy i najsłabszy Nemeczek sam zakradł się do obozu Czerwonych Koszul, a gdy go złapano i zanurzono w wodzie, nie poprosił o litość.", w:"Najsłabszy chłopiec okazał się najodważniejszy z całej drużyny."},
 {id:"A6", l:"kamienie", m:"Przyjaźń", a:"Przyjaciel nie zostawia nas w niebezpieczeństwie.", e:"W „Kamieniach na szaniec” Aleksandra Kamińskiego Zośka i Alek zorganizowali akcję pod Arsenałem, aby odbić Rudego z rąk gestapo, choć ryzykowali życie.", w:"Ich postawa dowodzi, że przyjaźń sprawdza się w najtrudniejszych chwilach."},
 {id:"A7", l:"kamienie", m:"Patriotyzm", a:"Patriotyzm to gotowość do działania dla ojczyzny.", e:"Harcerze z „Kamieni na szaniec” zaczynali od małego sabotażu, np. Alek zdjął niemiecką tablicę z pomnika Kopernika, a potem walczyli w Szarych Szeregach.", w:"Pokazali, że miłość do ojczyzny wyraża się w czynach, a nie tylko w słowach."},
 {id:"A8", l:"wigilia", m:"Przemiana", a:"Człowiek może się zmienić nawet po wielu latach.", e:"Ebenezer Scrooge z „Opowieści wigilijnej” Charlesa Dickensa po wizycie trzech duchów ze skąpca stał się hojnym i życzliwym człowiekiem.", w:"Ten przykład dowodzi, że na przemianę nigdy nie jest za późno."},
 {id:"A9", l:"wigilia", m:"Pieniądze", a:"Pieniądze nie dają szczęścia.", e:"Bogaty Scrooge był samotny i nieszczęśliwy, a biedna rodzina Cratchitów cieszyła się świętami, bo jej członkowie się kochali.", w:"Szczęście zależy od bliskich ludzi, a nie od majątku."},
 {id:"A10", l:"narnia", m:"Przebaczenie", a:"Przebaczenie może odmienić winowajcę.", e:"Edmund z „Opowieści z Narnii” C.S. Lewisa zdradził rodzeństwo, ale Aslan mu przebaczył i oddał za niego życie.", w:"Edmund zrozumiał swój błąd i stał się lojalnym bratem oraz sprawiedliwym królem."},
 {id:"A11", l:"narnia", m:"Pokusa", a:"Uleganie pokusom prowadzi do krzywdy innych.", e:"Edmund dał się skusić Białej Czarownicy, która obiecała mu rachatłukum i władzę, i zdradził rodzeństwo.", w:"Pokazuje to, że kto ulega pokusom, łatwo krzywdzi najbliższych."},
 {id:"A12", l:"ksiaze", m:"Przyjaźń", a:"Przyjaźń wymaga czasu i odpowiedzialności.", e:"Lis z „Małego Księcia” Antoine’a de Saint-Exupéry’ego wyjaśnia, że jesteśmy odpowiedzialni za to, co oswoiliśmy, a róża jest wyjątkowa, bo Książę poświęcił jej czas.", w:"Przyjaźni nie da się kupić – trzeba ją budować cierpliwie."},
 {id:"A13", l:"ksiaze", m:"Dorośli", a:"Dorośli często zapominają, co jest naprawdę ważne.", e:"Mieszkańcy planet odwiedzanych przez Małego Księcia, np. bankier liczący gwiazdy czy król bez poddanych, zajmują się sprawami, które nie mają sensu.", w:"W pogoni za „poważnymi sprawami” dorośli tracą to, co najcenniejsze."},
 {id:"A14", l:"tadeusz", m:"Przebaczenie", a:"Przebaczenie kończy spór.", e:"W „Panu Tadeuszu” Adama Mickiewicza Gerwazy, który przez lata pragnął zemsty na Soplicach, przebaczył umierającemu Jackowi Soplicy.", w:"Dzięki temu skończyła się wieloletnia waśń rodów."},
 {id:"A15", l:"tadeusz", m:"Przemiana", a:"Dawne winy można odkupić.", e:"Jacek Soplica, który w gniewie zabił Stolnika Horeszkę, jako ksiądz Robak poświęcił życie walce o wolną Polskę.", w:"Jego los dowodzi, że prawdziwa skrucha wyraża się w czynach."},
 {id:"A16", l:"balladyna", m:"Władza", a:"Żądza władzy prowadzi do zbrodni.", e:"Balladyna z dramatu Juliusza Słowackiego zabiła siostrę, by poślubić Kirkora, a potem popełniała kolejne zbrodnie, aby zdobyć koronę.", w:"Każda zbrodnia pociągała następną, aż bohaterka zginęła rażona piorunem."},
 {id:"A17", l:"dziady", m:"Zło i kara", a:"Kto krzywdzi innych, sam zostanie ukarany.", e:"Zły Pan z II części „Dziadów” Adama Mickiewicza był bez litości dla głodnych poddanych, dlatego po śmierci sam cierpi głód.", w:"Utwór uczy, że „kto nie był ni razu człowiekiem, temu człowiek nic nie pomoże”."},
 {id:"A18", l:"dziady", m:"Cierpienie", a:"Kto nie zaznał trosk, nie rozumie w pełni życia.", e:"Józio i Rózia z „Dziadów” nie mogą trafić do nieba, bo za życia znali tylko zabawę i przyjemności, a nigdy nie poznali goryczy.", w:"Pokazuje to, że człowiek musi poznać też trudności, by zrozumieć innych."},
 {id:"A19", l:"switezianka", m:"Wierność", a:"Złamanie danego słowa zostaje ukarane.", e:"Strzelec ze „Świtezianki” Adama Mickiewicza złamał przysięgę wierności i za karę zginął w odmętach jeziora.", w:"Ballada uczy, że danego słowa trzeba dotrzymywać."},
 {id:"A20", l:"zemsta", m:"Zemsta", a:"Kłótnie i zemsta nikomu nie przynoszą szczęścia.", e:"Cześnik i Rejent z „Zemsty” Aleksandra Fredry przez spór o mur stali się śmieszni, a ich kłótnia omal nie zniszczyła szczęścia Wacława i Klary.", w:"Dopiero zgoda przyniosła wszystkim spokój."},
 {id:"A21", l:"latarnik", m:"Siła literatury", a:"Literatura może poruszyć człowieka do głębi.", e:"Skawiński z „Latarnika” Henryka Sienkiewicza, czytając „Pana Tadeusza”, przypomniał sobie ojczyznę i tak się wzruszył, że zapomniał zapalić latarnię.", w:"Książka obudziła w nim tęsknotę i miłość do Polski."},
 {id:"A22", l:"latarnik", m:"Patriotyzm", a:"Miłość do ojczyzny nie wygasa mimo lat tułaczki.", e:"Skawiński przez wiele lat walczył i pracował w różnych krajach świata, a mimo to wciąż czuł się Polakiem.", w:"Ten przykład pokazuje, że ojczyznę nosi się w sercu, gdziekolwiek się jest."},
 {id:"A23", l:"syzyf", m:"Siła literatury", a:"Literatura może obudzić patriotyzm.", e:"W „Syzyfowych pracach” Stefana Żeromskiego recytacja „Reduty Ordona” przez Zygiera sprawiła, że Marcin Borowicz poczuł się Polakiem.", w:"Jeden wiersz okazał się silniejszy niż lata rusyfikacji."},
 {id:"A24", l:"reduta", m:"Patriotyzm", a:"Za wolność warto zapłacić najwyższą cenę.", e:"W „Reducie Ordona” Adama Mickiewicza obrońcy walczą do końca, a Ordon wysadza redutę, by nie oddać jej wrogom.", w:"Ich bohaterstwo stało się symbolem walki o wolność."},
 {id:"A25", l:"quovadis", m:"Wiara", a:"Wierność wartościom jest silniejsza niż strach.", e:"Chrześcijanie w „Quo vadis” Henryka Sienkiewicza ginęli na arenie, ale nie wyrzekli się wiary.", w:"Ich postawa poruszyła wielu Rzymian, m.in. Winicjusza."},
 {id:"A26", l:"quovadis", m:"Miłość", a:"Miłość może przemienić człowieka.", e:"Winicjusz z „Quo vadis” pod wpływem miłości do Ligii z dumnego i porywczego Rzymianina stał się łagodnym i dobrym człowiekiem.", w:"Miłość nauczyła go szacunku dla innych."},
 {id:"A27", l:"kleks", m:"Wyobraźnia", a:"Wyobraźnia pomaga w nauce.", e:"Pan Kleks z „Akademii Pana Kleksa” Jana Brzechwy uczył przez zabawę i fantazję, dlatego Adaś odkrył w Akademii swoje talenty.", w:"Dobra szkoła rozwija wyobraźnię, a nie tylko pamięć."},
 {id:"A28", l:"kajko", m:"Spryt", a:"Spryt może pokonać siłę.", e:"Niewysoki Kajko z komiksu Janusza Christy wielokrotnie przechytrzył liczniejszych i silniejszych Zbójcerzy.", w:"Pomysłowość często jest skuteczniejsza niż mięśnie."},
 {id:"A29", l:"kajko", m:"Marzenia", a:"Przyjaciel pomaga spełniać marzenia.", e:"Kajko i Kokosz nie wyśmiali marzenia Mirmiła o lataniu, tylko z pomocą ciotki-czarownicy pomogli mu je spełnić.", w:"Prawdziwi przyjaciele wspierają nas, nawet gdy nasze plany wydają się szalone."},
 {id:"A30", l:"kochanowski", m:"Cierpienie", a:"Poezja pomaga wyrazić ból.", e:"Jan Kochanowski w „Trenach” opisał rozpacz po śmierci córki Urszulki, np. w „Trenie VIII” mówi o pustce, jaką zostawiła w domu.", w:"Pisanie pozwoliło mu nazwać cierpienie i zmierzyć się z nim."}
];

// Szablony wstępów i zakończeń (… = uzupełnij)
const WZ_SZABLONY = [
 {form:"Rozprawka", wst:[
   ["Pytanie i teza","„Czy …?” – to pytanie zadaje sobie wielu ludzi. Uważam, że …, ponieważ … Postaram się to udowodnić, odwołując się do literatury."],
   ["Definicja i teza","… to … (wyjaśnij pojęcie z tematu). Moim zdaniem …, a przekonują mnie o tym losy bohaterów literackich."],
   ["Hipoteza","Czy …? Na to pytanie trudno odpowiedzieć jednoznacznie. Rozważę argumenty za i przeciw, a odpowiedź podam w zakończeniu."]],
  zak:[
   ["Potwierdzenie tezy","Podsumowując, przytoczone przykłady potwierdzają moją tezę, że … X, Y i Z pokazują, że … Myślę, że warto o tym pamiętać także dziś, ponieważ …"],
   ["Odpowiedź na hipotezę","Po rozważeniu argumentów dochodzę do wniosku, że … Przykłady X i Y pokazują …, a przykład Z – że … Dlatego …"]]},
 {form:"Przemówienie", wst:[
   ["Pytanie do słuchaczy","Drogie Koleżanki i Drodzy Koledzy! Czy zastanawialiście się kiedyś, …? Dziś chcę was przekonać, że …"],
   ["Opinia, z którą się nie zgadzasz","Szanowni Państwo! Często słyszę, że … Chciałbym przekonać was, że jest inaczej: …"]],
  zak:[
   ["Apel","Drodzy słuchacze! X, Y i Z pokazują, że … Dlatego apeluję do was: …! Dziękuję za uwagę."],
   ["Klamra","Drodzy przyjaciele! Na początku mówiłem, że … Mam nadzieję, że teraz zgodzicie się ze mną, że … Pamiętajmy o tym! Dziękuję za uwagę."]]},
 {form:"Opowiadanie", wst:[
   ["Zwykły dzień","To był zwykły …, kiedy … (kto, gdzie, kiedy – w dwóch zdaniach)."],
   ["Zapowiedź niezwykłego","Nigdy nie zapomnę dnia, w którym … Wszystko zaczęło się od …"]],
  zak:[
   ["Przemiana","Od tamtej pory … Zrozumiałem, że …"],
   ["Tajemnica","Do dziś nie wiem, czy to był sen. Wiem jednak, że …"]]}
];
// ====== Wzory – widoki i ćwiczenia ======
const WZBY = Object.fromEntries(WZORY.map(w => [w.id, w]));
const AKBY = Object.fromEntries(AKAPITY.map(a => [a.id, a]));
const WZ_STEPS = [["czytaj", "1. Czytaj"], ["wyjasnij", "2. Wyjaśnij"], ["odtworz", "3. Odtwórz"], ["przerob", "4. Przerób"]];
const WZ_FORMY = { rozprawka: "rozprawka", "przemówienie": "przemówienie", opowiadanie: "opowiadanie" };
let WZ = { id: null, step: "czytaj", p: 0, t: 0, pick: null, ok: 0, n: 0, fin: false, show: {}, cmp: false, lt: 0 };
let wzFilter = "all";
let AKM = "ucz"; // ucz | test | szablony
let AKQ = null;

function wzS(id) { S.wz = S.wz || {}; return (S.wz[id] = S.wz[id] || {}); }
function wzLogAdd(id, k) { S.wzLog = S.wzLog || []; S.wzLog.push({ d: today(), w: id, k }); if (S.wzLog.length > 400) S.wzLog = S.wzLog.slice(-400); S.xp += 15; }
function wzTick() { const now = Date.now(); const t = today(); S.days[t] = (S.days[t] || 0) + Math.max(1, Math.round(Math.min(60000, now - (WZ.lt || now)) / 1000)); WZ.lt = now; }
function wzSteps(id) {
  const s = (S.wz || {})[id] || {}; const w = WZBY[id];
  return [!!s.m, !!(s.x && w.ex.every((_, i) => s.x[i] !== undefined)), s.rs !== undefined, !!s.a];
}
function wzText(w) { // pełny tekst; dialog od nowej linii
  return w.paras.map(p => p.s.reduce((acc, s, i) => acc + (i === 0 ? "" : (/^–/.test(s) || /^–/.test(p.s[i - 1]) ? "\n" : " ")) + s, "")).join("\n\n");
}
function wzHl(str, w) { // zaznacz zwroty łączące
  let h = esc(str);
  const ph = w.lnk.slice().sort((a, b) => b.length - a.length).map(p => esc(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (ph.length) h = h.replace(new RegExp(ph.join("|"), "g"), m => `<span class="mark">${m}</span>`);
  return h;
}
function lekShort(id) { return (LEKBY[id]?.title || id).replace(/ \(.*\)$/, ""); }

// ---- lista wzorów ----
function viewWzory() {
  const list = WZORY.filter(w => wzFilter === "all" || w.form === wzFilter);
  const done = WZORY.filter(w => wzSteps(w.id).every(Boolean)).length;
  return `<div class="stack">
  <div class="stack s"><span class="eyebrow">Pisanie · ucz się na przykładach</span><h1>Wzory wypracowań</h1><p class="muted small">12 gotowych prac na poziomie dobrego ucznia 8 klasy. Samo czytanie nie wystarczy – przy każdym wzorze zrób 4 kroki. Ukończone: <b>${done}/12</b>.</p></div>
  <details class="card"><summary><b>Jak pracować ze wzorami</b></summary><div class="stack s" style="margin-top:10px">
   <ol class="clean small"><li><b>Czytaj i zaznacz</b> – wskaż tezę, argumenty i wnioski; przeczytaj komentarz do każdego akapitu.</li><li><b>Wyjaśnij</b> – odpowiedz krótko, dlaczego przykład pasuje do argumentu.</li><li><b>Odtwórz</b> – mając tylko plan, napisz pracę z pamięci własnymi słowami i porównaj z oryginałem.</li><li><b>Przerób</b> – napisz pracę na „bliźniaczy” temat tą samą metodą. Ta praca trafia do zwykłego sprawdzania.</li></ol>
   <div class="sep"></div>
   <p class="small"><b>Plan do egzaminu:</b> grudzień–styczeń – głównie wzory; luty–marzec – pół na pół wzory i własne prace; kwiecień – tylko własne prace na czas.</p>
   <p class="small"><b>Ucz się na pamięć części, a nie całych prac:</b> akapity z banku i szablony wstępów i zakończeń przydadzą się w każdym temacie.</p>
  </div></details>
  <div class="card flat small">Wzory są do ćwiczeń. Nie oddawaj ich jako pracy domowej – nauczyciel oceniałby wtedy nie twoje pisanie, a ty straciłbyś najcenniejsze uwagi.</div>
  <div class="grid2"><button class="btn quiet" data-a="wz-ak" data-k="ucz">Bank akapitów</button><button class="btn quiet" data-a="wz-ak" data-k="szablony">Wstępy i zakończenia</button></div>
  <div class="seg">${[["all", "Wszystkie"], ["rozprawka", "Rozprawki"], ["przemówienie", "Przemówienia"], ["opowiadanie", "Opowiadania"]].map(([k, l]) => `<button aria-pressed="${wzFilter === k}" data-a="wz-f" data-k="${k}">${l}</button>`).join("")}</div>
  <div class="stack s">${list.map(w => { const st = wzSteps(w.id); const n = st.filter(Boolean).length; return `<button class="lek" data-a="wz-open" data-id="${w.id}"><div class="row between" style="width:100%"><span class="chip ${w.form === "opowiadanie" ? "on" : ""}">${esc(w.form)}</span><span class="wz-dots" aria-label="${n} z 4 kroków">${st.map(x => `<i class="${x ? "on" : ""}"></i>`).join("")}</span></div><span class="ti">${esc(w.short)}</span><span class="small">${esc(w.topic.split(". ")[0])}${w.topic.includes("?") ? "" : "."}</span><span class="au">${w.lek.map(lekShort).map(esc).join(" · ")}</span></button>`; }).join("")}</div>
  </div>`;
}

// ---- jeden wzór ----
function viewWzor(id) {
  const w = WZBY[id]; if (!w) return `<p>Nie znaleziono wzoru.</p>`;
  if (WZ.id !== id) wzReset(id, "czytaj");
  const st = wzSteps(id);
  let body = "";
  if (WZ.step === "czytaj") body = wzMark(w);
  if (WZ.step === "wyjasnij") body = wzExplain(w);
  if (WZ.step === "odtworz") body = wzRebuild(w);
  if (WZ.step === "przerob") body = wzAdapt(w);
  return `<div class="stack">
  <div class="stack s"><span class="eyebrow">Wzór ${w.id.slice(1)} · ${esc(w.form)}</span><h2>${esc(w.short)}</h2><p class="small">${esc(w.topic)}</p></div>
  <div class="steps">${WZ_STEPS.map(([k, l], i) => `<button aria-current="${WZ.step === k ? "step" : "false"}" data-a="wz-step" data-k="${k}">${st[i] ? "✓ " : ""}${l}</button>`).join("")}</div>
  ${body}</div>`;
}
function wzReset(id, step) { WZ = { id, step, p: 0, t: 0, pick: null, ok: 0, n: 0, fin: false, show: {}, cmp: false, lt: WZ.lt }; }

function wzFull(w, notes) {
  return `<div class="stack s">${w.paras.map(p => `<div class="card stack s"><span class="eyebrow">${esc(p.k)}</span><p class="wz-txt">${wzHl(p.s.reduce((acc, s, i) => acc + (i === 0 ? "" : (/^–/.test(s) || /^–/.test(p.s[i - 1]) ? "\n" : " ")) + s, ""), w)}</p>${notes ? `<div class="model small"><b>Komentarz:</b> ${esc(p.n)}</div>` : ""}</div>`).join("")}<p class="tiny muted">Na żółto: zwroty, które warto przenosić do własnych prac.</p></div>`;
}
function wzMark(w) {
  const s = wzS(w.id);
  if (WZ.fin) {
    const r = s.m || { ok: WZ.ok, n: WZ.n };
    return `<div class="card hero stack s"><span class="eyebrow">Krok 1 zaliczony</span><div class="row" style="align-items:baseline;gap:12px"><span class="big">${r.ok}/${r.n}</span><span class="muted">trafnych wskazań</span></div><p class="small">Przeczytaj jeszcze raz całość z komentarzami, a potem przejdź do kroku 2.</p></div>
    ${wzFull(w, true)}
    <div class="grid2"><button class="btn ghost" data-a="wz-again">Jeszcze raz</button><button class="btn" data-a="wz-step" data-k="wyjasnij">Dalej: wyjaśnij</button></div>`;
  }
  const P = w.paras[WZ.p]; const allDone = WZ.t >= P.t.length;
  let inner = "";
  if (!allDone) {
    const [q, a] = P.t[WZ.t]; const ch = WZ.pick !== null;
    inner = `<p class="q-text">${esc(q)}</p><p class="small muted">Dotknij zdania.</p>
    <div class="opts">${P.s.map((x, i) => { let cls = ""; if (ch) { if (i === a) cls = "right"; else if (i === WZ.pick) cls = "wrong"; } return `<button class="opt ${cls}" aria-pressed="${WZ.pick === i}" data-a="wz-pick" data-i="${i}" ${ch ? "disabled" : ""}><span class="box">${i + 1}</span><span class="otxt">${esc(x)}</span></button>`; }).join("")}</div>
    ${ch ? `<div class="fb ${WZ.pick === a ? "ok" : "no"}"><span class="h">${WZ.pick === a ? "Dobrze!" : "Nie tym razem – właściwe zdanie jest zaznaczone na zielono."}</span></div><button class="btn block" data-a="wz-nt">Dalej</button>` : ""}`;
  } else {
    inner = `<p class="wz-txt">${wzHl(P.s.reduce((acc, s, i) => acc + (i === 0 ? "" : (/^–/.test(s) || /^–/.test(P.s[i - 1]) ? "\n" : " ")) + s, ""), w)}</p>
    <div class="model small"><b>Komentarz:</b> ${esc(P.n)}</div>
    <button class="btn block" data-a="wz-np">${WZ.p < w.paras.length - 1 ? "Następny akapit" : "Zakończ krok 1"}</button>`;
  }
  return `<div class="stack s"><div class="q-meta"><span class="eyebrow">Akapit ${WZ.p + 1}/${w.paras.length} · ${esc(P.k)}</span><span class="q-num">${WZ.ok}/${WZ.n}</span></div>
  <div class="progress"><i style="width:${(WZ.p / w.paras.length) * 100}%"></i></div>
  <div class="card stack s">${inner}</div>
  ${WZ.p > 0 ? `<details class="card"><summary><b>Poprzednie akapity</b></summary><div class="passage" style="margin-top:8px">${esc(w.paras.slice(0, WZ.p).map(p => p.s.join(" ")).join("\n\n"))}</div></details>` : ""}</div>`;
}
function wzExplain(w) {
  const s = wzS(w.id); s.x = s.x || {}; s.xa = s.xa || {};
  return `<p class="small muted">Odpowiedz krótko, 1–2 zdania, własnymi słowami. Potem porównaj ze wzorem i oceń się uczciwie.</p>
  <details class="card"><summary><b>Tekst wzoru</b></summary><div class="passage" style="margin-top:8px">${esc(wzText(w))}</div></details>
  ${w.ex.map(([q, m], i) => { const shown = WZ.show[i] || s.x[i] !== undefined; return `<div class="card stack s"><span class="eyebrow">Pytanie ${i + 1}/${w.ex.length}</span><p><b>${esc(q)}</b></p>
   <textarea data-a="wz-x" data-i="${i}" style="min-height:80px" placeholder="Twoja odpowiedź…">${esc(s.xa[i] || "")}</textarea>
   ${shown ? `<div class="model small"><b>Wzorcowa odpowiedź:</b> ${esc(m)}</div><div class="lv">${[[1, "Dobrze"], [0.5, "Częściowo"], [0, "Źle"]].map(([v, l]) => `<button style="padding:0 10px" aria-pressed="${s.x[i] === v}" data-a="wz-xg" data-i="${i}" data-v="${v}">${l}</button>`).join("")}</div>` : `<button class="btn quiet" data-a="wz-show" data-i="${i}">Pokaż wzorcową odpowiedź</button>`}</div>`; }).join("")}
  <button class="btn block" data-a="wz-step" data-k="odtworz" ${w.ex.every((_, i) => s.x[i] !== undefined) ? "" : "disabled"}>Dalej: odtwórz z pamięci</button>`;
}
function wzChecks(w, txt) {
  const out = []; const low = txt.toLowerCase(); const wn = words(txt);
  out.push([wn >= MIN_WORDS ? "ok" : wn > 180 ? "warn" : "bad", `Długość: ${wn} wyrazów`, wn >= MIN_WORDS ? "" : "Na egzaminie minimum to 200 wyrazów."]);
  const paras = txt.split(/\n\s*\n|\n/).filter(p => words(p) >= 3).length;
  out.push([paras >= 3 ? "ok" : "warn", `Akapity: ${paras}`, paras >= 3 ? "" : "Podziel tekst na wstęp, rozwinięcie i zakończenie."]);
  for (const id of w.lek) { const L = LEK_KW.find(x => x.id === id); const hit = L && L.kw.some(k => k.test(txt)); out.push([hit ? "ok" : "warn", (hit ? "Jest: " : "Brakuje: ") + lekShort(id), hit ? "" : "We wzorze ta lektura była przykładem – możesz też użyć innej, jeśli pasuje."]); }
  if (w.form !== "opowiadanie") {
    const th = /(uważam|moim zdaniem|sądzę|jestem przekonan|chcę was|chciałbym|chciałabym|przekonać was|spróbuję rozważyć|czy )/i.test(txt.split(/\n/).slice(0, 3).join(" "));
    out.push([th ? "ok" : "warn", th ? "Teza (lub hipoteza) we wstępie" : "Nie widzę tezy we wstępie", th ? "" : "Napisz wprost swoje stanowisko, np. „Uważam, że…”."]);
    const zk = /(podsumowując|dochodzę do wniosku|dlatego|apeluję|dziękuję za uwagę)/i.test(low);
    out.push([zk ? "ok" : "warn", zk ? "Zakończenie z wnioskiem" : "Brak wyraźnego zakończenia", zk ? "" : "Zacznij ostatni akapit np. od „Podsumowując, …”."]);
  }
  if (w.form === "przemówienie") {
    const pz = /(drodzy|drogie|szanown)/i.test(txt) && /dziękuję za uwagę/i.test(low);
    out.push([pz ? "ok" : "warn", pz ? "Zwrot do słuchaczy i podziękowanie" : "Forma przemówienia niepełna", pz ? "" : "Przemówienie: zwrot do słuchaczy na początku i „Dziękuję za uwagę” na końcu."]);
  }
  if (w.form === "opowiadanie") {
    const dl = txt.split("\n").some(l => /^\s*[–—-]\s*\S/.test(l));
    out.push([dl ? "ok" : "warn", dl ? "Jest dialog" : "Brak dialogu", dl ? "" : "Wypowiedź od nowej linii i od myślnika: – Kim jesteś? – zapytałem."]);
    const kl = /(nagle|w tej (samej )?chwili|wtem|serce)/i.test(low);
    out.push([kl ? "ok" : "warn", kl ? "Widać punkt kulminacyjny" : "Punkt kulminacyjny?", kl ? "" : "Zaznacz moment największego napięcia, np. „Nagle…”."]);
  }
  return out;
}
function wzRebuild(w) {
  const s = wzS(w.id); const txt = s.r || ""; const wn = words(txt);
  return `<div class="card stack s"><span class="eyebrow">Masz tylko plan</span><ol class="clean small">${w.plan.map(p => `<li>${esc(p)}</li>`).join("")}</ol><p class="tiny muted">Nie zaglądaj do oryginału. Pisz własnymi słowami – nie musi być identycznie, ważne, żeby zachować budowę i przykłady.</p></div>
  <div class="row between"><span id="wzwc" class="wc ${wcClass(wn)}">${wn} wyrazów</span><span class="tiny muted">zapisuje się automatycznie</span></div>
  <textarea class="essay" data-a="wz-reb" placeholder="Napisz pracę z pamięci…">${esc(txt)}</textarea>
  ${WZ.cmp ? `<div class="card stack s"><span class="eyebrow">Porównanie</span>${wzChecks(w, txt).map(([l, h, d]) => `<div class="fb ${l === "ok" ? "ok" : l === "bad" ? "no" : "mid"}"><span class="h">${l === "ok" ? "✓ " : "! "}${esc(h)}</span>${d ? `<span class="small">${esc(d)}</span>` : ""}</div>`).join("")}</div>
  <details class="card" open><summary><b>Oryginał</b></summary><div style="margin-top:8px">${wzFull(w, false)}</div></details>
  <div class="card stack s"><p><b>Jak ci poszło?</b> <span class="small muted">Czy zachowałeś tezę, argumenty, przykłady i wnioski?</span></p><div class="lv">${[[1, "Dobrze"], [0.5, "Częściowo"], [0, "Słabo"]].map(([v, l]) => `<button style="padding:0 10px" aria-pressed="${s.rs === v}" data-a="wz-rs" data-v="${v}">${l}</button>`).join("")}</div></div>
  ${s.rs !== undefined ? `<button class="btn block" data-a="wz-step" data-k="przerob">Dalej: przerób na nowy temat</button>` : ""}`
  : `<button class="btn block" data-a="wz-cmp" ${wn < 30 ? "disabled" : ""}>Porównaj z oryginałem</button>`}`;
}
function wzAdapt(w) {
  const s = wzS(w.id); const tp = TEMATBY[w.twin.t];
  const es = s.a ? S.essays.find(e => e.id === s.a) : null;
  return `<div class="card hero stack s"><span class="eyebrow">Bliźniaczy temat · ${esc(tp.form)}</span><p class="q-text">${esc(tp.text)}</p></div>
  <div class="card stack s"><h3>Jak przerobić wzór</h3><p class="small">${esc(w.twin.h)}</p><div class="sep"></div><p class="small"><b>Budowa do zachowania:</b></p><ol class="clean small">${w.paras.map(p => `<li>${esc(p.k)}</li>`).join("")}</ol><p class="tiny muted">Nie przepisuj zdań ze wzoru – przenieś metodę i zwroty łączące.</p></div>
  ${es ? `<button class="btn block" data-a="wz-goes" data-eid="${esc(es.id)}">Otwórz moją pracę (${es.words || 0} wyrazów)</button>` : `<button class="btn block" data-a="wz-adapt">Zacznij pracę na ten temat</button>`}
  <p class="tiny muted">Praca pojawi się w zakładce Pisanie → Moje wypracowania. Przejdzie automatyczną kontrolę i możesz ją wysłać do sprawdzenia.</p>`;
}

// ---- bank akapitów, test, szablony ----
function viewAkapity() {
  const seg = `<div class="seg">${[["ucz", "Ucz się"], ["test", "Sprawdź się"], ["szablony", "Wstępy i zakończenia"]].map(([k, l]) => `<button aria-pressed="${AKM === k}" data-a="wz-ak" data-k="${k}">${l}</button>`).join("")}</div>`;
  let body = "";
  if (AKM === "ucz") {
    const byL = {}; AKAPITY.forEach(a => (byL[a.l] = byL[a.l] || []).push(a));
    body = `<p class="small muted">Gotowe akapity do wypracowań: <b>argument</b> → przykład → <i>wniosek</i>. Naucz się ich – pasują do wielu tematów.</p>
    ${Object.entries(byL).map(([l, arr]) => `<details class="card"><summary><b>${esc(lekShort(l))}</b> <span class="tiny muted">· ${arr.length}</span></summary><div class="stack s" style="margin-top:10px">${arr.map(a => `<div class="model stack s"><span class="chip" style="align-self:flex-start">${esc(a.m)}</span><p class="small"><b>${esc(a.a)}</b> ${esc(a.e)} <i>${esc(a.w)}</i></p></div>`).join("")}</div></details>`).join("")}`;
  }
  if (AKM === "szablony") {
    body = `<p class="small muted">Szablony do uzupełnienia (… = twoje słowa). Naucz się po jednym wstępie i jednym zakończeniu dla każdej formy.</p>
    ${WZ_SZABLONY.map(f => `<div class="card stack s"><h3>${esc(f.form)}</h3><span class="eyebrow">Wstęp</span>${f.wst.map(([n, t]) => `<div class="model small"><b>${esc(n)}:</b> ${esc(t)}</div>`).join("")}<span class="eyebrow">Zakończenie</span>${f.zak.map(([n, t]) => `<div class="model small"><b>${esc(n)}:</b> ${esc(t)}</div>`).join("")}</div>`).join("")}`;
  }
  if (AKM === "test") body = akTest();
  return `<div class="stack"><div class="stack s"><span class="eyebrow">Wzory</span><h1>Bank akapitów</h1></div>${seg}${body}</div>`;
}
function akStart() {
  const ids = shuffle(AKAPITY.map(a => a.id)).slice(0, 8);
  AKQ = { ids, i: 0, ok: 0, pick: null, shown: false, g: null, txt: "", kinds: ids.map((_, i) => i % 2 ? "w" : "e"), opts: ids.map(id => { const a = AKBY[id]; const d = shuffle(AKAPITY.filter(x => x.l !== a.l && x.m !== a.m)).slice(0, 2).map(x => x.id); return shuffle([id, ...d]); }) };
}
function akTest() {
  const s = S.wzAk || { n: 0, ok: 0 };
  if (!AKQ) return `<div class="card stack s"><h3>Sprawdź się</h3><p class="small">8 akapitów na zmianę: wybierz przykład pasujący do argumentu albo dopisz wniosek.</p>${s.n ? `<p class="small muted">Dotychczas: ${Math.round(s.ok / s.n * 100)}% (${s.n} zadań).</p>` : ""}<button class="btn block" data-a="wz-akgo">Start</button></div>`;
  if (AKQ.i >= AKQ.ids.length) return `<div class="card hero stack s"><span class="eyebrow">Wynik</span><div class="big">${dec(AKQ.ok)}/${AKQ.ids.length}</div><button class="btn block" data-a="wz-akgo">Jeszcze raz</button></div>`;
  const a = AKBY[AKQ.ids[AKQ.i]]; const k = AKQ.kinds[AKQ.i];
  let inner = "";
  if (k === "e") {
    const ch = AKQ.pick !== null;
    inner = `<p class="small muted">Który przykład pasuje do argumentu i wniosku?</p><div class="model small"><b>${esc(a.a)}</b> ______ <i>${esc(a.w)}</i></div>
    <div class="opts">${AKQ.opts[AKQ.i].map((id, j) => { let cls = ""; if (ch) { if (id === a.id) cls = "right"; else if (id === AKQ.pick) cls = "wrong"; } return `<button class="opt ${cls}" data-a="wz-akp" data-id="${id}" ${ch ? "disabled" : ""}><span class="box">${LET[j]}</span><span class="otxt">${esc(AKBY[id].e)}</span></button>`; }).join("")}</div>
    ${ch ? `<button class="btn block" data-a="wz-akn">Dalej</button>` : ""}`;
  } else {
    inner = `<p class="small muted">Dopisz wniosek: jedno zdanie, które wyjaśnia, co przykład udowadnia.</p><div class="model small"><b>${esc(a.a)}</b> ${esc(a.e)} …</div>
    <textarea data-a="wz-akw" style="min-height:80px" placeholder="Wniosek…">${esc(AKQ.txt)}</textarea>
    ${AKQ.shown ? `<div class="model small"><b>Wzór:</b> ${esc(a.w)}</div><div class="lv">${[[1, "Dobrze"], [0.5, "Częściowo"], [0, "Źle"]].map(([v, l]) => `<button style="padding:0 10px" data-a="wz-akg" data-v="${v}">${l}</button>`).join("")}</div>` : `<button class="btn quiet block" data-a="wz-aks">Pokaż wzór</button>`}`;
  }
  return `<div class="stack s"><div class="q-meta"><span class="eyebrow">${esc(lekShort(a.l))} · ${esc(a.m)}</span><span class="q-num">${AKQ.i + 1}/${AKQ.ids.length}</span></div><div class="progress"><i style="width:${AKQ.i / AKQ.ids.length * 100}%"></i></div><div class="card stack s">${inner}</div></div>`;
}
function akRecord(score) {
  S.wzAk = S.wzAk || { n: 0, ok: 0 }; S.wzAk.n++; S.wzAk.ok += score; AKQ.ok += score;
  AKQ.i++; AKQ.pick = null; AKQ.shown = false; AKQ.txt = "";
  if (AKQ.i >= AKQ.ids.length) wzLogAdd("AK", "test");
  save();
}
function wzReportLine(from) {
  const log = (S.wzLog || []).filter(l => l.d >= from);
  const done = WZORY.filter(w => wzSteps(w.id).every(Boolean)).length;
  const ak = S.wzAk && S.wzAk.n ? ` · akapity: ${Math.round(S.wzAk.ok / S.wzAk.n * 100)}%` : "";
  return `Wzory: ${log.length} ćwiczeń w tym tygodniu · ukończone wzory: ${done}/12${ak}`;
}

// ---- zdarzenia ----
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-a]"); if (!b) return;
  const a = b.dataset.a; if (!a.startsWith("wz-") || ["wz-x", "wz-reb", "wz-akw"].includes(a)) return;
  wzTick();
  const y = window.scrollY; let keepY = false;
  if (a === "wz-open") { wzReset(b.dataset.id, "czytaj"); SESS = null; go("pisanie", "wzor", b.dataset.id); return; }
  if (a === "wz-f") { wzFilter = b.dataset.k; keepY = true; }
  else if (a === "wz-ak") { AKM = b.dataset.k; if (V.view !== "akapity") { go("pisanie", "akapity"); return; } }
  else if (a === "wz-step") { WZ.step = b.dataset.k; WZ.cmp = false; if (b.dataset.k === "czytaj") wzReset(WZ.id, "czytaj"); }
  else if (a === "wz-again") wzReset(WZ.id, "czytaj");
  else if (a === "wz-pick") { if (WZ.pick === null) { const P = WZBY[WZ.id].paras[WZ.p]; WZ.pick = +b.dataset.i; WZ.n++; if (WZ.pick === P.t[WZ.t][1]) WZ.ok++; } keepY = true; }
  else if (a === "wz-nt") WZ.t++, WZ.pick = null;
  else if (a === "wz-np") {
    const w = WZBY[WZ.id]; WZ.p++; WZ.t = 0; WZ.pick = null;
    if (WZ.p >= w.paras.length) { WZ.fin = true; WZ.p = w.paras.length - 1; const s = wzS(w.id); s.m = { ok: WZ.ok, n: WZ.n, d: today() }; wzLogAdd(w.id, "czytaj"); save(); }
  }
  else if (a === "wz-show") { WZ.show[b.dataset.i] = true; keepY = true; }
  else if (a === "wz-xg") { const s = wzS(WZ.id); s.x = s.x || {}; const first = !WZBY[WZ.id].ex.every((_, i) => s.x[i] !== undefined); s.x[b.dataset.i] = +b.dataset.v; if (first && WZBY[WZ.id].ex.every((_, i) => s.x[i] !== undefined)) wzLogAdd(WZ.id, "wyjasnij"); save(); keepY = true; }
  else if (a === "wz-cmp") { WZ.cmp = true; }
  else if (a === "wz-rs") { const s = wzS(WZ.id); if (s.rs === undefined) wzLogAdd(WZ.id, "odtworz"); s.rs = +b.dataset.v; save(); keepY = true; }
  else if (a === "wz-adapt") {
    const w = WZBY[WZ.id]; const e = { id: "E" + Date.now(), topic: w.twin.t, created: today(), plan: {}, text: "", self: {}, tutor: {}, req: {}, words: 0, wzor: w.id };
    S.essays.push(e); const s = wzS(w.id); s.a = e.id; wzLogAdd(w.id, "przerob"); save(); essayStep = "temat"; go("pisanie", "esej", e.id); return;
  }
  else if (a === "wz-goes") { essayStep = "temat"; go("pisanie", "esej", b.dataset.eid); return; }
  else if (a === "wz-akgo") { akStart(); }
  else if (a === "wz-akp") { AKQ.pick = b.dataset.id; keepY = true; }
  else if (a === "wz-akn") { akRecord(AKQ.pick === AKQ.ids[AKQ.i] ? 1 : 0); }
  else if (a === "wz-aks") { AKQ.shown = true; keepY = true; }
  else if (a === "wz-akg") { akRecord(+b.dataset.v); }
  render(); if (keepY) window.scrollTo(0, y); else window.scrollTo(0, 0);
});
document.addEventListener("input", ev => {
  const el = ev.target; const a = el.dataset?.a; if (!a || !a.startsWith("wz-")) return;
  wzTick();
  if (a === "wz-x") { const s = wzS(WZ.id); s.xa = s.xa || {}; s.xa[el.dataset.i] = el.value; debounceSave(); }
  if (a === "wz-reb") { const s = wzS(WZ.id); s.r = el.value; debounceSave(); const n = words(el.value); const wc = document.getElementById("wzwc"); if (wc) { wc.textContent = n + " wyrazów"; wc.className = "wc " + wcClass(n); } const btn = document.querySelector('[data-a="wz-cmp"]'); if (btn) btn.disabled = n < 30; }
  if (a === "wz-akw" && AKQ) AKQ.txt = el.value;
});
(function () { const st = document.createElement("style"); st.textContent = ".wz-txt{white-space:pre-wrap;line-height:1.65}.wz-dots{display:flex;gap:4px}.wz-dots i{width:12px;height:12px;border-radius:3px;background:var(--line)}.wz-dots i.on{background:var(--ok)}"; document.head.appendChild(st); })();
