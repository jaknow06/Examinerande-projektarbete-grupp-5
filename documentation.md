# Standups:  
* 8/12:  
  * Elliot:  
    * Jobbar just nu på att skapa detaljvy sidan med fält för info/data, sen sen vi började har han skapat en simple 404 sida och börjat planera sitt arbete.  
  * Jakub:  
    * Jobbar just nu med card-komponenten och har gjort klart startsidan och navigering med tillfällig basic css.  
  * Mikael:  
    * Jobbar just nu med visa favoriter och har gjort klart det tomma läget i MinSamling. Hans lista med favoriter är skriven men väntar på card-komponenten innan han kan fortsätta.
  * Adrian 
    * Har börjat bygga söksidan och påbörjat sökfältet med usestate.
  
* 10/12:
  * Elliot:
    * Gjorde nyss klart detaljvyns sida(show.jsx) så den ligger på pull request, ska nu börja på favorit contexten har även ändrat namn på item.jsx till show.jsx eftersom det var mer relevant.
  * Jakub:
    * Jobbar just nu med en visa mer knapp längst ned för att ladda in fler serier.
  * Mikael:
    * Jobbar med formulär och validering. Har gjort klart visa favoriter.
    
* 15/12:
  * Elliot:
    * Har skapat ett utkast på favorit context som sparar id på favoriterna i localstorage men ska bygga om det så den sparar all data som behövs för att direkt kunna loopa upp card-komponenterna. Såg även än bugg med att vissa serier saknar data i api:et som gör att show sidan krashar så ska bygga in skydd för det. 
  * Jakub:
    * Har gjort klart visa mer knappen och skapat en pull request. Jobbar just nu på att skapa en knapp i headern som låter en byta mellan ljust och mörkt tema.
  * Mikael:
    * Har gjort klart formuläret, validering och skapat en pull request. Jobbar nu med att koppla in formuläret i min samling.

* 17/12:
  * Mikael:
    * Har skrivit klart Min samling med favoriter från context, card-lista och ta bort knapp. Jobbar nu med localstorage för anteckningar och style.
  * Adrian:
    * Har kopplat sökformuläret till APIn så titlar syns och ger återkoppling vid laddning. 
  * Jakub:
    * Gör små ändringar i css och är nästan klar med att göra både ThemeContext och ThemeProvider.

# Retro:
* Sprint 1: 
Under sprint 1 tyckte vi att planeringen fungerade bra och att vi kom igång med arbetet på ett bra sätt. Vi såg dock att vi kunde förbättra vår kommunikation och vårt samarbete genom att stämma av oftare, hjälpa varandra vid problem och hålla varandra uppdaterade. Detta ville vi fokusera mer på inför nästa sprint.

* Sprint 2: 
Under sprint 2 märkte vi att vår kommunikation och vårt samarbete hade förbättrats jämfört med sprint 1. Vi stämde av oftare med varandra, hjälptes åt vid problem och höll varandra mer uppdaterade om arbetet. Vi blev också bättre på att kommunicera på pull request och stämma av om ändringarna var bra. Vi tycker att detta gjorde arbetet mer strukturerat och effektivt.
