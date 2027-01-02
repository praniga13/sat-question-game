/* Question-bank set: Boundaries (Standard English Conventions).
   Three new questions for each source item, matched to its difficulty. Each line is one sentence:
   IC   | text before | last word before the boundary | rest (a new independent clause)
   CA   | text before | word | conjunctive adverb | rest (a new independent clause)
   SV   | text before | word | rest (no punctuation belongs at the boundary)
   SUP, SUP— SUP( | text before (opens the element) | word | rest (the element must be closed with the matching mark)
   INTRO| introductory element | word | main clause
   COL  | complete clause | word | list or explanation
   Q    | text before | subject | verb | rest (a statement, not a question) */
(()=>{const{pick,shuffle,W,add,assign}=RX;
const Q='Which choice completes the text so that it conforms to the conventions of Standard English?';
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const sp=s=>{const i=s.indexOf(' ');return i<0?[s,'']:[s.slice(0,i),s.slice(i)]};
const make=(src,l,line)=>{const f=line.split('|');const t=f[0];let p,ch,ex;
 if(t==='IC'){const[,b,w,r]=f;const[a1,rest]=sp(r);const semi=pick([0,1]);
  ch=[semi?`${w}; ${a1}`:`${w}. ${cap(a1)}`,`${w}, ${a1}`,`${w} ${a1}`,`${w} (${a1}`];p=`${b} ______${rest}`;
  ex=W(`The text before the blank and the text after it are both independent clauses, so they must be separated by ${semi?'a semicolon':'a period'}.`,[`A comma alone can't join two independent clauses (comma splice).`,`With no punctuation, the two clauses run together (run-on sentence).`,`An opening parenthesis needs a closing one, and it can't join two clauses.`])}
 else if(t==='CA'){const[,b,w,adv,r]=f;
  ch=[`${w}; ${adv},`,`${w}, ${adv},`,`${w}; ${adv}`,`${w} ${adv},`];p=`${b} ______ ${r}`;
  ex=W(`"${adv}" begins a new independent clause, so a semicolon goes before it and a comma after it.`,[`A comma before "${adv}" creates a comma splice.`,`"${adv}" needs a comma after it when it starts a clause.`,`With no punctuation before "${adv}," the two clauses run together.`])}
 else if(t==='SV'){const[,b,w,r]=f;const bad=shuffle([',',';',':','—']).slice(0,3);
  ch=[w,...bad.map(m=>w+m)];p=`${b} ______ ${r}`;
  ex=W(`No punctuation belongs between "${w}" and "${r.split(' ').slice(0,2).join(' ')}": the text flows directly as one grammatical unit.`,bad.map(m=>`${m===','?'A comma':m===';'?'A semicolon':m===':'?'A colon':'A dash'} would break up ${/^(is|are|was|were|has|have|had|can|will|would|could|should|may|might|must|[a-z]+s|[a-z]+ed)$/.test(r.split(' ')[0])?'the sentence between its subject and verb':'words that belong together'}.`))}
 else if(t.startsWith('SUP')){const m=t.slice(3);const[,b,w,r]=f;const close=m==='('?')':m;const pool=[',','—',';',''].filter(x=>x!==close);const bad=m==='('?[',','—','']:shuffle(pool).slice(0,3);
  ch=[w+close,...bad.map(x=>w+x)];p=`${b} ______ ${r}`;const nm={',':'comma','—':'dash','(':'parenthesis'}[m];
  ex=W(`The element that begins with a ${nm} is extra (nonessential) information, so it must be closed with a matching ${m==='('?'closing parenthesis':nm}.`,bad.map(x=>x===''?`Leaving out punctuation fails to close the nonessential element.`:x===';'?`A semicolon is used between independent clauses, not to close an element.`:`A ${x===','?'comma':'dash'} doesn't match the ${nm} that opens the element.`))}
 else if(t==='INTRO'){const[,b,w,r]=f;const[a1,rest]=sp(r);
  ch=[`${w}, ${a1}`,`${w}; ${a1}`,`${w}. ${cap(a1)}`,`${w}: ${a1}`];p=`${b} ______${rest}`;
  ex=W(`"${b.trim()} ${w}" is an introductory element, not a complete sentence, so a comma correctly separates it from the main clause.`,[`A semicolon must separate two independent clauses; the introductory element isn't one.`,`A period would leave the introductory element as a fragment.`,`A colon must follow a complete clause.`])}
 else if(t==='COL'){const[,b,w,r]=f;const[a1,rest]=sp(r);
  ch=[`${w}: ${a1}`,`${w}; ${a1}`,`${w}. ${cap(a1)}`,`${w} ${a1}`];p=`${b} ______${rest}`;
  ex=W(`The text before the blank is a complete clause, and what follows explains or lists what it introduces, so a colon is correct.`,[`A semicolon must be followed by an independent clause.`,`A period would leave the words after the blank as a fragment.`,`With no punctuation, the clause runs into the list or explanation.`])}
 else if(t==='COLI'){const[,b,w,r]=f;const[a1,rest]=sp(r);
  ch=[`${w}: ${a1}`,`${w}, ${a1}`,`${w} ${a1}`,`${w} (${a1}`];p=`${b} ______${rest}`;
  ex=W(`The clause after the blank explains the claim in the clause before it, and a colon correctly introduces that explanation.`,[`A comma alone can't join two independent clauses (comma splice).`,`With no punctuation, the two clauses run together.`,`An opening parenthesis needs a closing one, and it can't join two clauses.`])}
 else if(t==='Q'){const[,b,s,v,r]=f;
  ch=[`${s} ${v} ${r}.`,`${s} ${v} ${r}?`,`${v} ${s} ${r}?`,`${v} ${s} ${r}.`];p=`${b} ______`;
  ex=W(`The sentence is a statement, so it uses statement word order (subject before verb: "${s} ${v}") and ends with a period.`,[`A statement shouldn't end with a question mark.`,`This is question word order, and the sentence isn't a direct question.`,`This uses question word order in a statement.`])}
 else throw new Error('type '+t);
 add(src,'Standard English Conventions',l,'Boundaries',p,Q,ch,ex)};
const L=s=>s.trim().split('\n').map(t=>t.trim()).filter(Boolean);
const BE=L(`
IC|The city's oldest bakery opened in 1902 on a narrow side|street|its ovens are still fired with wood every morning.
SV|The students in Ms. Alvarez's science|class|grew bean plants under different colors of light.
INTRO|After the heavy rain finally|stopped|the children ran outside to splash in the puddles.
Q|Many visitors to the lighthouse don't know how old it is. In fact,|it|is|the oldest working lighthouse on this part of the coast
SUP,|The hummingbird, one of the smallest birds in the|world|can flap its wings more than fifty times per second.
IC|Sea otters often float on their backs while they|eat|they use their bellies as tables for holding food.
SV|The painting that hangs above the library's front|desk|was donated by a local artist.
INTRO|Because the bridge was closed for|repairs|drivers had to take a longer route into town.
IC|Maple syrup is made by boiling the sap of maple|trees|it takes about forty gallons of sap to make one gallon of syrup.
SV|A group of volunteers from the neighborhood|cleaned|the park every Saturday morning in May.
SUP—|The museum's newest exhibit—a collection of old|maps|opened to the public last weekend.
INTRO|Before the first snow of the|season|farmers in the valley bring their cattle down from the hills.
COL|The recipe calls for only three|ingredients|flour, water, and salt.
IC|Giant pandas spend most of their day|eating|a single panda may eat more than twenty pounds of bamboo daily.
SV|The tallest building in the|city|has eighty-five floors and a garden on its roof.
Q|Some people think the song is a recent hit. Actually,|it|was|first recorded more than sixty years ago
SUP,|Keanu Adams, a high school junior from|Ohio|won first prize in the national spelling contest.
INTRO|When the orchestra finished its final|piece|the audience stood and applauded for several minutes.
IC|The ferry to the island runs only twice a|day|travelers should check the schedule before they arrive.
SV|Several species of frogs in the rain|forest|lay their eggs on leaves above streams.
CA|The trail is steep and rocky in|places|however|most hikers can reach the top in about two hours.
INTRO|To prepare for the spelling|bee|Marisol studied a list of difficult words every night.
IC|Camels can travel long distances without drinking|water|they store fat, not water, in their humps.
SV|The new rules for the school's parking|lot|will take effect next month.
SUP(|The town's annual pumpkin festival (held every October since|1954|draws thousands of visitors.
IC|The first public library in the town had only one hundred|books|today it holds more than forty thousand.
SV|Many of the trees planted along Elm|Street|are more than a century old.
INTRO|During the long winter|months|bears rest in dens and live off stored fat.
COL|The soccer team needs two new pieces of|equipment|a goal net and a set of practice cones.
IC|Octopuses are known for their|intelligence|some have learned to open jars to get food inside.
SV|The author's first novel, published when she was twenty-two,|tells|the story of a girl who builds a radio.
INTRO|If you visit the park in early|spring|you can see thousands of tulips in bloom.
Q|Tourists often ask why the tower leans. The answer is simple:|the ground beneath it|is|soft and has settled unevenly over time
SUP,|The ship's captain, who had sailed the route many times|before|knew exactly where the dangerous rocks were.
IC|The garden's tomatoes ripened early this|year|the family made sauce from them in July.
SV|The sound of the waves crashing against the|rocks|helped Tariq fall asleep.
CA|The weather forecast predicted sunny|skies|instead|a thunderstorm rolled in by noon.
INTRO|While the soup simmered on the|stove|Kenji set the table for dinner.
IC|The old radio still|works|it picks up stations from as far away as Canada.
SV|A photograph of the town's first fire|station|hangs in the entrance of the city hall.
SUP—|The class's favorite book—a mystery set in a small coastal|town|was written by a local author.
INTRO|Although the test was|difficult|most students finished it on time.
COL|Kiara packed the essentials for her|hike|water, a map, and a warm jacket.
IC|Earthworms have no|eyes|they sense light through their skin.
SV|The students who joined the robotics|club|meet every Tuesday after school.
Q|Visitors sometimes wonder whether the paintings are originals. In fact,|they|are|all copies made by art students
SUP,|Chef Lorena Ruiz, the owner of a small café on Pine|Street|teaches cooking classes on weekends.
INTRO|As the sun rose over the|lake|the fog slowly began to lift.
IC|Penguins cannot|fly|their wings work like flippers in the water.
SV|The water in the large pond behind the|school|freezes solid every January.
CA|The store was crowded on|Saturday|therefore|Nadia decided to shop on Sunday morning.
INTRO|In the center of the|village|a tall clock tower chimes every hour.
IC|The city built a new bike lane along the|river|more people now ride to work.
SV|The list of supplies for the art|project|includes paint, brushes, and large sheets of paper.
SUP(|The library's used book sale (which raises money for new|books|takes place every spring.
IC|The desert can be very hot during the|day|at night, temperatures often drop sharply.
SV|A small herd of deer from the nearby|woods|wanders into the meadow each evening.
INTRO|Once the paint had|dried|the students hung their posters in the hallway.
COL|The bakery is famous for one|item|its giant cinnamon rolls.
IC|Moss often grows on the north side of|trees|that side usually gets less direct sunlight.
SV|The ancient coins found in the|field|were made of silver and bronze.
Q|Many people assume that bats are rare in the city. In reality,|several species|are|found in parks and under bridges downtown
SUP,|The puzzle, which had more than two thousand|pieces|took the family a month to finish.
INTRO|After a long day at the|museum|the students rode the bus back to school.
IC|The new playground opened last|week|it already has become the busiest spot in the park.
SV|The melody of the old folk|song|has been passed down for generations.
CA|The bus was running|late|consequently|Dmitri missed the first few minutes of class.
INTRO|Without a|map|the hikers relied on the position of the sun to find their way.
IC|Honeybees communicate through|dance|their movements show other bees where to find flowers.
SV|The tall grass along the edges of the|pond|provides shelter for ducks and frogs.
SUP—|Her grandmother's recipe—a spicy stew made with beans and|corn|won first place at the county fair.
INTRO|Because the power went|out|the family played board games by flashlight.
COL|The class voted on the theme for its|mural|animals of the local forest.
IC|The volcano has not erupted in three hundred|years|scientists still monitor it closely.
SV|The librarian at the downtown|branch|recommends a new book to Mia every week.
Q|Some people believe the old mill is haunted. Of course,|there|is|no evidence to support that idea
SUP,|The team's coach, a former professional|player|taught the students how to pass the ball accurately.
INTRO|At the end of the school|year|the students planted a tree in the courtyard.
IC|Dolphins sleep with one half of their brain at a|time|the other half stays alert for danger.
SV|The bright red barn at the end of the|road|was built by the farmer's grandfather.
CA|The recipe is|simple|nevertheless|it takes several hours to prepare.
INTRO|Since the store opened in|1985|it has been run by the same family.
IC|The school's garden produces more vegetables than the cafeteria can|use|the extra food is donated to a local shelter.
SV|The sound of children laughing in the|playground|carried across the quiet street.
SUP(|The river's source (a small spring high in the|mountains|is surprisingly hard to reach.
INTRO|To make the bread|rise|the baker placed the dough in a warm corner of the kitchen.
COL|Mateo has one goal for the|summer|learning to swim across the lake.
IC|Sloths move very|slowly|they may spend an entire day in a single tree.
SV|The paintings in the museum's east|wing|were created by artists from all over the world.
Q|Many people think the statue is made of stone. Actually,|it|is|made of painted wood
SUP,|Ms. Chen, the school's music|teacher|organized the spring concert.
INTRO|Near the top of the|mountain|the trees become short and twisted.
IC|The train was crowded this|morning|many passengers had to stand.
SV|A row of colorful houses along the|harbor|attracts photographers from around the world.
CA|The lake is beautiful in|summer|moreover|it's a popular spot for ice skating in winter.
INTRO|When the alarm|rang|everyone walked calmly out of the building.
IC|The old oak tree fell during the|storm|workers removed it the next morning.
SV|The instructions printed on the side of the|box|explain how to assemble the shelf.
SUP—|The city's oldest bridge—built of stone in|1821|still carries cars across the river.
INTRO|After months of|practice|Lena could finally play the entire song without a mistake.
COL|The fruit stand sells three kinds of|apples|red, green, and yellow.
IC|The students planted sunflowers in|May|by August, the flowers were taller than the fence.
SV|The people waiting in line for the|concert|started cheering when the doors opened.
Q|Visitors often ask if the fountain's water is safe to drink. Unfortunately,|it|is|not treated for drinking, so visitors should bring their own water
SUP,|The movie, which was filmed entirely in the|desert|won several awards.
INTRO|Along the edge of the|pond|a family of ducks searched for food.
IC|The town's annual parade was canceled because of|rain|it will be held next weekend instead.
`);
const BE2=L(`
IC|The hiking trail is closed this|week|a fallen tree is blocking the path.
SV|The bright yellow flowers in Grandma's|garden|attract dozens of bees every afternoon.
INTRO|Before leaving for the|airport|Yusuf double-checked that he had his passport.
Q|Some people think the clock tower is decorative. In fact,|it|has|kept accurate time for over a century
SUP,|The lake, which is fed by three mountain|streams|stays cold even in August.
IC|The students' science fair projects were|impressive|one group built a working model of a wind turbine.
SV|The instructions for the new video|game|are printed on a card inside the case.
CA|The museum is free on|Sundays|as a result|it is often crowded on those days.
INTRO|Throughout the long|summer|the family grew tomatoes, peppers, and squash.
COL|The zoo's newest residents arrived last|week|two red pandas from a zoo overseas.
IC|Lightning often strikes tall|objects|people should avoid standing under trees during storms.
SV|The narrow streets of the old|city|are lined with small shops and cafés.
SUP—|The soup—made from carrots, ginger, and|coconut|was the most popular dish at the festival.
INTRO|Whenever it snows|heavily|the school opens two hours late.
IC|The comic book store downtown closed last|year|a bakery now occupies the building.
SV|A large flock of geese from the north|stops|at the lake every fall.
Q|Some students believe the test is optional. However,|it|is|required for everyone in the course
SUP(|The recipe's secret ingredient (a pinch of|cinnamon|gives the sauce a warm flavor.
INTRO|Using only cardboard and|tape|the students built a bridge that could hold ten books.
IC|The kitten was afraid of the vacuum|cleaner|it hid under the bed whenever someone turned it on.
SV|The brightly painted murals in the subway|station|were created by local high school students.
CA|The road was covered with|ice|therefore|the school buses ran on a delayed schedule.
INTRO|Because the library was|quiet|Amara was able to finish her homework quickly.
COL|The club has one rule for its|members|everyone must help clean up after meetings.
IC|The park's fountain was turned off for the|winter|it will be turned back on in April.
SV|The workers who built the new|stadium|finished the project ahead of schedule.
SUP,|The mountain, which is covered in snow for most of the|year|attracts skiers from around the world.
INTRO|After the concert|ended|the musicians signed autographs for their fans.
IC|Bamboo is one of the fastest-growing plants on|Earth|some species can grow nearly three feet in a single day.
SV|The old photographs in the family|album|show the house as it looked a century ago.
Q|Many customers assume the bakery makes only bread. Actually,|it|is|best known for its cakes
SUP—|The storm—the strongest to hit the area in|decades|knocked down hundreds of trees.
INTRO|When the game was|tied|the coach called a time-out to plan the final play.
IC|The library's new computers are much faster than the old|ones|students no longer have to wait for pages to load.
SV|The man selling flowers at the corner|market|gives a free rose to every customer on Fridays.
CA|The mountain trail is|challenging|however|the view from the summit is worth the effort.
INTRO|Inside the old wooden|chest|Rosa found letters written by her great-grandmother.
COL|The backpack has two useful|features|a waterproof lining and padded straps.
IC|Owls can turn their heads very|far|some can rotate their heads about three-quarters of the way around.
SV|The students from the local high|school|volunteered at the animal shelter.
SUP(|The town's only movie theater (built in|1938|still shows films every weekend.
INTRO|If the weather stays|clear|we'll be able to see the meteor shower tonight.
IC|The bakery sells out of croissants by|nine|customers who want them must arrive early.
SV|A thick layer of fog from the|ocean|covered the town this morning.
Q|Some people think the river is too polluted for fish. In fact,|it|has|become much cleaner in recent years
SUP,|The students, who had practiced for|weeks|performed the play without a single mistake.
INTRO|Before the invention of the|refrigerator|people kept food cold with blocks of ice.
IC|The coral reef is home to thousands of|species|many of them are found nowhere else.
SV|The twenty students on the debate|team|traveled to the state capital for the tournament.
CA|The new phone is|expensive|nevertheless|it has sold out in many stores.
INTRO|Like many|cats|Pepper enjoys sleeping in warm, sunny spots.
COL|The town is famous for one|event|its summer kite festival.
IC|Cheetahs can run extremely|fast|they can reach speeds of about sixty miles per hour.
SV|The large wooden table in the dining|room|was made by Jonah's grandfather.
SUP—|The class pet—a small, friendly|hamster|sleeps most of the day.
INTRO|As the train pulled into the|station|passengers gathered their bags.
IC|The museum's dinosaur skeleton is a|replica|the original bones are stored in a research lab.
SV|The noise from the construction site across the|street|made it hard to concentrate.
Q|Some fans think the band broke up last year. In fact,|it|is|recording a new album right now
SUP,|Dr. Imani Brooks, a veterinarian who specializes in|horses|visited the farm to examine the new foal.
INTRO|Despite the cold|weather|hundreds of people attended the outdoor concert.
IC|The river flooded last|spring|many homes near its banks were damaged.
SV|The best seats in the entire|theater|are in the front row of the balcony.
CA|The store's prices are|low|in addition|its staff is friendly and helpful.
INTRO|To protect the young|plants|the gardener covered them with cloth on cold nights.
COL|Nora's favorite weekend activity is|simple|reading in the hammock on the porch.
IC|The orchestra practiced for three hours|yesterday|today the musicians will rest.
SV|The shells that Leo collected at the|beach|are displayed on a shelf in his room.
SUP(|The school's mascot (a large green|frog|appears at every home game.
INTRO|After finishing her|homework|Priya went outside to play basketball.
IC|Tigers are excellent|swimmers|they often cool off in rivers and lakes.
SV|The directions to the campsite on the park's|website|are easy to follow.
Q|Many people believe the island is uninhabited. Actually,|about two hundred people|are|living there year-round
SUP—|The family's car—an old blue station|wagon|has traveled more than two hundred thousand miles.
INTRO|Since the new bus route|started|Lila has been getting to school much faster.
IC|The garden center is closed on|Mondays|it is open every other day of the week.
SV|The colorful kites flying above the|beach|could be seen from miles away.
CA|The soccer field was|muddy|consequently|the game was moved to the next day.
INTRO|Although Marco was|nervous|he gave an excellent speech.
COL|The museum's gift shop sells a popular|souvenir|tiny models of the building itself.
IC|The class went on a field trip to the|farm|they learned how cheese is made.
SV|The rules of the board game that Ana's family|plays|are printed on the inside of the box lid.
SUP,|The bakery, which opened just last|month|already has a line out the door every morning.
INTRO|On the first day of|school|the principal greeted every student at the door.
IC|The bridge was painted bright|orange|it is easy to see even in thick fog.
SV|A giant statue of a horse stands in the town|square|near the fountain.
Q|Some people think the old theater is closed. In fact,|it|is|hosting a play this weekend
SUP(|The bird's call (a series of short, sharp|whistles|can be heard from across the valley.
INTRO|Just before|sunset|the sky turned bright orange and pink.
IC|The students counted the birds at the feeder every|morning|by the end of the month, they had seen twenty different species.
SV|Each of the paintings in the gallery's main|room|was made by a student at the art school.
CA|The forecast called for|rain|however|the sun shone all afternoon.
INTRO|For the science|fair|Jalen tested which paper airplane design could fly the farthest.
COL|The library offers a special service for young|readers|free weekly story times.
IC|The old barn was falling|apart|the family decided to build a new one.
SV|The students' drawings of local|wildlife|were displayed at the town hall.
SUP—|The pond—home to turtles, frogs, and several kinds of|fish|is a favorite spot for the science class.
`);
const BM=L(`
SUP—|Marine biologist Amaya Torres—who has spent more than a decade studying coral reefs in the|Caribbean|has found that some corals recover from bleaching faster than others.
CA|Many early photographs were made on glass|plates|consequently|few of them have survived without cracks.
SV|The novelist Chinua|Okeke|set his most recent book in a fishing village on the coast of West Africa.
IC|In 1920, the small museum displayed only a handful of local|artifacts|today, its collection includes more than fifty thousand objects.
COL|The architect designed the library to serve two|purposes|storing the town's historical records and providing a quiet space for study.
SUP,|The Atacama Desert, one of the driest places on|Earth|receives less than a millimeter of rain in some years.
INTRO|Hoping to reduce traffic|downtown|city officials added three new bus routes last fall.
SV|The results of the survey conducted by the students in the economics|class|surprised even their teacher.
CA|The glacier has been shrinking for|decades|nevertheless|it still covers much of the mountain's northern slope.
SUP(|The artist's largest mural (which covers the entire side of a six-story|building|took nearly two years to complete.
IC|Honey never truly|spoils|archaeologists have found edible honey in ancient tombs.
SV|The photographs that Lena Park took during her travels across|Mongolia|were exhibited at a gallery in Seoul.
INTRO|Built in the early|1800s|the stone bridge still carries traffic across the river.
COL|The study identified the main cause of the bees'|decline|a parasite that weakens their immune systems.
SUP—|The orchestra's new conductor—a violinist who grew up in|Brazil|has introduced audiences to many works by Latin American composers.
CA|The company's first electric car was|expensive|however|its later models were priced for ordinary buyers.
SV|The collection of letters donated to the university|library|includes correspondence from several well-known poets.
IC|The bird's bright feathers attract|mates|they also make the bird easier for predators to spot.
SUP,|The town's main street, which was paved with cobblestones in|1890|is now closed to car traffic on weekends.
INTRO|To study how ants|communicate|researchers tracked the chemical trails that the insects left behind.
SV|The chef Aisha|Bello|opened her first restaurant in a converted train station.
COL|The museum's newest exhibit focuses on a single|topic|the history of timekeeping.
CA|The farmers planted drought-resistant|crops|as a result|their harvests were steady even during dry years.
SUP(|The novel's main character (a retired sailor who runs a small|bookstore|narrates the story in a warm, humorous voice.
IC|Some plants can sense when they are being|touched|the leaves of the Venus flytrap snap shut when an insect brushes against them.
SV|The students who participated in the school's exchange|program|spent a semester living with families in Japan.
INTRO|Unlike most|spiders|the ogre-faced spider hunts by throwing a net over its prey.
SUP—|The ancient city of Petra—carved directly into sandstone|cliffs|attracts visitors from around the world.
CA|The library extended its evening|hours|in addition|it began offering free tutoring on weekends.
SV|The sculptures on display in the courtyard of the art|museum|were made from recycled metal.
IC|The recipe had been in the family for|generations|no one knew who had first created it.
COL|The documentary follows the lives of two|people|a fisher in Norway and a rice farmer in Vietnam.
SUP,|The violinist, who began playing at the age of|four|performed her first solo concert at twelve.
INTRO|After analyzing thousands of|samples|the researchers concluded that the river's water quality had improved.
SV|The town's decision to build a new community|center|was praised by residents of all ages.
CA|The hikers were|exhausted|still|they pressed on toward the summit.
SUP(|The festival's most popular event (a race in which participants carry heavy wheels of|cheese|draws crowds every year.
IC|The ancient Romans used volcanic ash in their|concrete|some of their structures are still standing today.
SV|A report published by the city's transportation|department|found that bike use had doubled in five years.
INTRO|As more people moved to the|suburbs|the downtown shopping district began to decline.
COL|The robot was designed to perform one|task|sorting recyclable materials at a waste facility.
SUP—|The poet's first collection—published when she was only nineteen years|old|won a national award.
CA|The rare orchid blooms only once every few|years|therefore|botanists travel long distances to see it.
SV|The teachers at the small rural|school|created a garden where students grow vegetables for lunch.
IC|Sea levels have risen steadily over the past|century|coastal cities are building seawalls to protect their shorelines.
SUP,|The bridge, which connects the city to a small island in the|harbor|was completed in 1937.
INTRO|Having lived in four different|countries|the author writes with unusual insight about cultural differences.
SV|The painter Ruth|Asawa|is known for her hanging sculptures made of looped wire.
COL|The team faced a difficult|question|how to build a shelter that could withstand hurricane winds.
CA|The first version of the app was difficult to|use|accordingly|the developers redesigned its menus.
SUP(|Tomatoes (which were once thought to be|poisonous|are now eaten around the world.
IC|The museum closed for renovations in|March|it will reopen with new galleries next fall.
SV|The dozens of volunteers who helped clean up the|beach|collected more than a ton of trash.
INTRO|In a study of more than two hundred|families|researchers found that shared meals were linked to better sleep in children.
SUP—|The company's headquarters—a former textile factory built in|1880|now houses offices and a rooftop garden.
CA|The puzzle looked|simple|in fact|it took the team nearly an hour to solve.
SV|The author's descriptions of the mountain|landscape|make readers feel as though they are standing there.
IC|The town's main water source is a deep underground|aquifer|the water there is thousands of years old.
COL|The recipe calls for an unusual|ingredient|dried rose petals.
SUP,|Titan, the largest of Saturn's many|moons|has lakes of liquid methane on its surface.
`);
const BM2=L(`
IC|The first steam locomotives were slow and|unreliable|within a few decades, they were crossing entire continents.
SUP,|The jazz pianist, who recorded more than forty|albums|rarely performed in large concert halls.
CA|The city's population grew rapidly in the|1950s|consequently|new schools had to be built in nearly every neighborhood.
SV|The bright blue tiles that cover the walls of the old|mosque|were made by hand in the 1600s.
INTRO|Inspired by her grandmother's|quilts|the artist creates large fabric collages.
COL|The expedition had a clear|goal|reaching the source of the river before the rainy season began.
SUP—|The mountain gorilla—one of the most endangered animals in|Africa|has increased in number thanks to conservation efforts.
IC|The old mill no longer grinds|grain|it now serves as a museum of local history.
SV|Students enrolled in the summer coding|program|build a simple video game by the end of the course.
CA|The novel received mixed reviews when it was first|published|however|it is now considered a classic.
SUP(|The town's historic lighthouse (which was decommissioned in|1965|is open to visitors on weekends.
INTRO|Working late into the|night|the engineers finally fixed the problem with the satellite's antenna.
SV|The bakery owned by Tomás and Lucia|Reyes|sells bread made from wheat grown on their own farm.
IC|Some birds migrate at|night|the cooler air helps them conserve energy during long flights.
COL|The student council made one major|change|adding a recycling bin to every classroom.
SUP,|The documentary, which took five years to|film|follows a family of elephants across the savanna.
CA|The bridge was built to carry horse-drawn|wagons|therefore|it had to be reinforced when cars became common.
SV|The pottery shards discovered near the ancient|settlement|suggest that its residents traded with distant communities.
INTRO|Once considered a minor|poet|Emilia Vargas is now recognized as one of the most important writers of her generation.
SUP—|The park's largest tree—a redwood more than three hundred feet|tall|is estimated to be over a thousand years old.
IC|The city's subway system opened in|1904|it now carries millions of passengers each day.
SV|The mathematician Lin|Zhao|developed a new method for predicting traffic patterns.
CA|The store stopped selling plastic water|bottles|instead|it installed a free water-refilling station.
COL|Scientists were puzzled by one|observation|the birds always returned to the same tree each spring.
SUP(|The cookbook (which includes recipes from more than thirty|countries|has become a bestseller.
INTRO|To reduce the amount of food|waste|the cafeteria began composting leftovers.
IC|Elephants have an excellent sense of|smell|they can detect water from miles away.
SV|The long, winding road that leads to the mountain|village|is closed during heavy snow.
CA|The first test of the rocket|failed|nevertheless|the engineers learned valuable lessons from it.
SUP,|The ship, which had been missing for nearly a|century|was found at the bottom of Lake Superior.
INTRO|Known for its colorful|buildings|the neighborhood attracts photographers from around the world.
COL|The book explores an intriguing|idea|that animals may experience emotions much like humans do.
SV|Several of the paintings displayed at the gallery's spring|exhibition|were sold on the first day.
IC|Archaeologists found the remains of a large house at the|site|its walls were decorated with painted plaster.
SUP—|The festival's final event—a fireworks show over the|harbor|lasted nearly an hour.
CA|The phone's battery lasts two full|days|moreover|it charges completely in less than an hour.
SV|The guitarist Marisol|Ibarra|grew up listening to her father's collection of old records.
INTRO|During the construction of the new|highway|workers discovered the remains of an ancient village.
SUP(|The hotel's most famous guest (a writer who stayed there for more than a|decade|wrote several novels in its lobby.
IC|The film was shot entirely in black and|white|the director wanted it to resemble old newsreels.
COL|The program offers students a rare|opportunity|working alongside professional scientists in a research lab.
CA|The new law was|popular|still|some residents worried about its cost.
SV|The team of engineers responsible for the bridge's|design|won a national award.
SUP,|The city's oldest restaurant, which opened in|1887|still serves its original recipe for clam chowder.
INTRO|After decades of|neglect|the historic theater was restored to its original condition.
IC|The desert tortoise spends most of its life|underground|its burrows protect it from extreme heat and cold.
SV|Each of the essays in the new|collection|explores a different aspect of life in a small town.
CA|The coral reef has been damaged by warming|waters|in response|scientists have begun growing new coral in underwater nurseries.
SUP—|The novel's setting—a crowded apartment building in|Cairo|is described in vivid detail.
COL|The architect used one material throughout the|building|locally quarried limestone.
INTRO|Because honeybees pollinate many|crops|their decline worries farmers around the world.
SV|The songs on the band's latest|album|blend traditional folk melodies with electronic beats.
IC|Some frogs can survive being frozen|solid|their bodies produce a natural antifreeze that protects their cells.
SUP(|The town's annual race (which follows a route along the|river|attracts runners from across the state.
CA|The company's sales fell sharply last|year|as a result|it closed several of its stores.
`);
const BM3=L(`
IC|The desert blooms only after heavy|rains|seeds can lie dormant in the soil for years waiting for the right conditions.
SUP,|The sculptor, who works mainly with reclaimed|wood|has created pieces for parks in twelve countries.
CA|The bus route was|discontinued|consequently|many residents now ride bicycles to work.
SV|Fossils discovered in the cliffs along the|coast|include the remains of ancient sea creatures.
INTRO|Determined to finish the|marathon|Keiko kept running despite the pain in her ankle.
COL|The survey revealed a surprising|trend|more teenagers are reading printed books than five years ago.
SUP—|The bird's nest—a delicate cup woven from grass and spider|silk|can stretch as the chicks grow.
IC|The old factory was converted into|apartments|its brick walls and tall windows were preserved.
SV|The dancer Akua|Mensah|choreographed a piece inspired by Ghanaian folk tales.
CA|The river is too shallow for large|ships|therefore|goods are carried by small barges.
SUP(|The mountain's summit (which is often hidden by|clouds|can be seen clearly only a few days each year.
INTRO|At the start of each|class|the teacher plays a short piece of classical music.
SV|The windows of the old stone|church|are made of stained glass from the 1700s.
IC|Some deep-sea fish produce their own|light|they use it to attract prey in the darkness.
COL|The author's new novel is told from an unusual|perspective|that of a house that has stood for two hundred years.
SUP,|The island, which can be reached only by|ferry|has no cars or paved roads.
CA|The first edition of the map contained several|errors|accordingly|the publisher issued a corrected version.
SV|The students who designed the school's new|logo|presented their ideas to the principal.
INTRO|With its bright orange|wings|the monarch butterfly is easy to recognize.
SUP—|The company's founder—a former teacher with no business|experience|started the company in her garage.
IC|The storm damaged the town's power|lines|many homes were without electricity for three days.
SV|The old clock in the train station's main|hall|has kept accurate time for more than a century.
CA|The library's collection was|small|however|it included several rare books.
COL|The experiment tested a simple|hypothesis|that plants grow faster when exposed to music.
SUP(|The author's first book (a collection of short stories about her|hometown|was published when she was twenty-five.
INTRO|Once a busy fishing|port|the town is now known for its art galleries.
SV|The scientist Rashid|Karimi|studies how glaciers move across mountain valleys.
IC|The farmers' market moved to a new location last|spring|it now operates in the parking lot of the old mall.
CA|The hiking trail was|overgrown|nevertheless|the volunteers cleared it in a single weekend.
SUP,|The trumpet player, who had never performed in|public|was nervous before the concert.
COL|The restaurant is known for one|dish|a spicy noodle soup made with fresh herbs.
SV|The murals that decorate the walls of the community|center|tell the story of the neighborhood's history.
INTRO|Although it is only three inches|long|the pygmy seahorse can change color to match its surroundings.
SUP—|The river's delta—a vast network of channels and|islands|supports hundreds of bird species.
IC|Many ancient cities were built on|hills|the high ground made them easier to defend.
CA|The storm weakened before reaching the|coast|as a result|damage was lighter than expected.
SV|The research team led by Dr. Sofia|Lindgren|discovered a new species of beetle in the rain forest.
SUP(|The country's longest river (which flows for more than two thousand|miles|provides water for millions of people.
INTRO|After the invention of the printing|press|books became far more affordable.
COL|The city faces a growing|problem|a shortage of affordable housing.
IC|The museum's oldest artifact is a stone|tool|it was made more than a million years ago.
SV|The players on the winning|team|received medals at a ceremony in the town square.
CA|The painting was thought to be a|forgery|in fact|tests later proved it was genuine.
SUP,|The cactus, which stores water in its thick|stem|can survive for months without rain.
INTRO|To celebrate the library's hundredth|anniversary|the city held a week-long book festival.
SUP—|The team's new strategy—passing the ball quickly instead of|dribbling|helped them win the championship.
IC|The old lighthouse no longer guides|ships|it has been turned into a small hotel.
SV|The two languages spoken in the|region|share many words but use different alphabets.
CA|The train was|delayed|therefore|the passengers missed their connecting flights.
COL|The gardener shared her secret for growing large|tomatoes|watering the plants deeply but infrequently.
SUP(|The chef's signature dessert (a chocolate cake filled with|raspberries|is served only on weekends.
INTRO|Far below the ocean's|surface|strange creatures thrive in complete darkness.
SV|The photographs taken by the rover on|Mars|show rocks that may have been shaped by water.
IC|The town's population doubled in ten|years|new schools and roads had to be built.
CA|The recipe calls for fresh|herbs|however|dried herbs can be used instead.
SUP,|The poet, whose work has been translated into many|languages|grew up in a small village in Chile.
INTRO|Rising more than two thousand feet above the|valley|the cliffs are popular with experienced climbers.
`);
const BH=L(`
SUP—|In her study of nineteenth-century textile mills, historian Maren Vogt argues that the mills' night shifts—which were often staffed by teenagers recruited from distant farming|communities|reshaped family life across the region.
INTRO|According to a study by economists Dalia Haddad and Peter|Lund|the opening of a single large grocery store can lower food prices across an entire neighborhood.
IC|The bacterium thrives in the boiling water of hot springs, where few other organisms can|survive|its enzymes remain stable at temperatures that would destroy those of most living things.
COLI|The researchers' explanation for the pattern was|straightforward|the seeds that germinated most quickly were those that had passed through the digestive systems of birds.
CA|Early accounts described the volcano's 1815 eruption as a purely local|disaster|however|later research revealed that its ash cloud cooled temperatures around the world the following year.
SUP,|The Kuiper Belt, a vast region of icy bodies beyond the orbit of|Neptune|is thought to contain material left over from the formation of the solar system.
SV|The hundreds of handwritten recipes that the chef collected from her relatives in Oaxaca and|Puebla|form the basis of her acclaimed cookbook.
INTRO|Drawing on interviews with more than two hundred former factory|workers|sociologist Ines Carvalho traces how the closure of the region's plants affected its small towns.
SUP(|The glass frog's translucent skin (through which its heart and other organs are clearly|visible|may help the animal avoid predators by reducing its shadow on leaves.
IC|For centuries, the manuscript was attributed to a single|author|recent analysis of its handwriting suggests that at least three scribes contributed to it.
SV|The ceramic vessels that archaeologist Tomoko Arai and her team excavated near the|riverbank|contain traces of fermented rice.
CA|The new telescope can detect far fainter objects than its|predecessors|consequently|astronomers expect it to reveal thousands of previously unknown galaxies.
SUP—|The composer's final symphony—left unfinished at her death in|1931|was completed decades later by one of her former students.
COLI|The novel's structure mirrors its central|theme|each chapter begins where the previous one ended, but from the perspective of a different character.
SV|Legal scholar Amara|Nwosu|argues that the court's decision changed how property rights are understood in the region.
IC|The species was long thought to be|extinct|in 2017, a small population was discovered on a remote island in the Pacific.
SUP,|The painting, which had hung unnoticed in a private home for more than a|century|was identified in 2019 as a lost work by the artist.
INTRO|Unable to find a publisher for her first|novel|the author printed and distributed copies herself.
CA|Most stars in the galaxy are smaller and dimmer than the|Sun|that is|they burn their fuel more slowly and can shine for trillions of years.
SV|The data collected by the network of ocean buoys over the past two|decades|reveal a steady warming of surface waters.
SUP—|Urban planner Kwame Asante's proposal—to replace the city's largest parking garage with a public|park|was approved by the council after months of debate.
IC|The tunnels beneath the city were originally dug as|quarries|the stone removed from them was used to build many of the city's famous buildings.
COL|The dancers' costumes were made from an unexpected|material|recycled plastic bags, cut into strips and woven together.
SUP(|The Great Pacific Garbage Patch (a vast area of floating debris between California and|Hawaii|is difficult to measure because much of the plastic has broken into tiny particles.
CA|The film's budget was extremely|limited|nevertheless|its director managed to shoot on location in five countries.
SV|Each of the seventy-two poems in Rosa Delgado's new|collection|is written in the form of a letter.
INTRO|Once dismissed by critics as mere|decoration|the artist's geometric quilts are now displayed in major museums.
SUP,|The axolotl, a salamander native to the lakes of Mexico|City|can regrow lost limbs, parts of its heart, and even portions of its brain.
IC|The city's first public park was designed as a place for workers to escape crowded|factories|its winding paths and open lawns were meant to imitate the countryside.
SV|The pigments that medieval illuminators used to decorate|manuscripts|were often made from crushed minerals and plants.
SUP—|The tardigrade—a microscopic animal sometimes called a "water|bear"|can survive extreme cold, intense radiation, and even the vacuum of space.
COL|The committee's report identified the root cause of the bridge's|failure|a design flaw in the steel joints connecting its main supports.
CA|The ancient road was built primarily for military|purposes|nevertheless|merchants soon began using it to transport goods.
SV|The biologists Hana Kobayashi and Elias|Brandt|documented the first known case of tool use by a species of fish.
IC|Some trees communicate through underground fungal|networks|they can share nutrients and even send chemical warning signals to one another.
INTRO|Having studied the migration patterns of monarch butterflies for three|decades|entomologist Laura Mendez has documented a steady decline in their numbers.
SUP(|The author's most famous novel (which she wrote in just six|weeks|has never gone out of print since its publication in 1953.
SUP,|The Rosetta Stone, discovered in 1799 near the Egyptian town of|Rashid|allowed scholars to decipher ancient hieroglyphs.
CA|The survey's sample was|small|accordingly|the researchers cautioned against drawing broad conclusions from it.
SV|The lengthy report released last month by the state's environmental|agency|recommends stricter limits on water use.
IC|The ancient city's streets were laid out in a precise|grid|each block was the same size and faced the same direction.
COLI|The researchers noticed something unusual about the|fossils|all of them were oriented in the same direction, as though swept there by a powerful current.
SUP—|The pianist's recording of the sonatas—made in a single afternoon in|1955|is still regarded as one of the finest ever produced.
INTRO|To test whether crows can recognize individual human|faces|researchers wore masks while trapping and banding the birds.
SV|The painter Frida|Kahlo|is known for her vivid self-portraits, many of which draw on Mexican folk traditions.
IC|Most of the world's fresh water is not readily|accessible|it is frozen in glaciers and ice caps or stored deep underground.
CA|The company's early products were sold only in its home|country|later|they became available in more than sixty nations.
SUP,|The aye-aye, a lemur found only in|Madagascar|taps on tree bark with its long middle finger to locate insects.
SV|Among the most significant findings of the ten-year|study|was the discovery that the forest's bird species were shifting their ranges uphill.
SUP(|The river's seasonal floods (which deposit rich sediment across the surrounding|plains|have made the valley one of the region's most productive farming areas.
COLI|The poet's later work shows a striking|change|the long, elaborate lines of her early poems give way to short, spare ones.
IC|The museum acquired the sculpture in|1962|it was not put on display until after a lengthy restoration in 2004.
INTRO|Although the bacterium was first identified in|1880|its role in causing the disease was not understood until decades later.
SUP—|The settlement's layout—a series of circular houses arranged around a central|plaza|suggests that its residents valued communal gatherings.
CA|The bridge's steel cables had begun to|corrode|as a result|engineers recommended replacing them within five years.
SV|The writers whose essays appear in the anthology's final|section|all grew up in rural communities.
SUP,|The blue whale, the largest animal known to have ever|lived|can weigh as much as 150 tons.
IC|The sound of a cricket's chirp changes with the|temperature|on warm nights, crickets chirp more rapidly than on cool ones.
COL|The study's authors proposed a new explanation for the|phenomenon|changes in ocean currents rather than rising air temperatures.
SUP(|Marie Curie's notebooks (which are still slightly radioactive more than a century after she used|them|are stored in lead-lined boxes.
SV|The research vessel carrying oceanographer Tavita Leota and her|crew|reached the trench after three weeks at sea.
INTRO|In an effort to revive the struggling|downtown|the city converted several vacant office buildings into apartments.
CA|The first prototype of the engine was|heavy|moreover|it consumed far more fuel than the designers had expected.
SUP—|The map's most unusual feature—a detailed illustration of sea monsters lurking off the|coast|reflects the fears of sailors at the time.
IC|Ravens have been observed solving multistep|puzzles|in one experiment, they used a short stick to retrieve a longer one that could reach food.
SV|The ornate ceilings of the palace's main|halls|were painted by a team of artists over the course of twenty years.
SUP,|The town's oldest house, built by a shipbuilder in|1742|has been converted into a museum of maritime history.
COL|The biologist's findings challenged a long-held|assumption|that the species could survive only in undisturbed old-growth forests.
INTRO|Based on the chemical composition of the|meteorite|scientists believe it originated on Mars.
CA|The glacier is retreating at an unprecedented|rate|in fact|it has lost nearly half its mass since 1950.
SV|The photographs that Ansel|Adams|took in Yosemite helped build public support for protecting wilderness areas.
IC|The poet rarely revised her|work|most of her poems were published exactly as she first wrote them.
SUP(|The city's transit authority (which operates buses, trains, and|ferries|announced plans to expand service to the airport.
SUP—|Saltwater crocodiles—the largest living|reptiles|can grow to more than twenty feet in length.
COL|The inventor's notebooks reveal his primary|inspiration|the flight of birds, which he sketched hundreds of times.
SV|A team of archaeologists from the University of|Nairobi|uncovered stone tools that are more than three million years old.
CA|The treaty was signed in|1648|however|fighting continued in some regions for several more years.
INTRO|Like many of her contemporaries in the Harlem|Renaissance|the writer drew on the rhythms of blues and jazz.
SUP,|The Namib Desert, which stretches along the Atlantic coast of southern|Africa|is home to beetles that collect drinking water from fog.
IC|The novel was initially rejected by more than a dozen|publishers|it went on to sell millions of copies worldwide.
SV|The instructions engraved on the base of the ancient|instrument|explain how to use it to track the movements of the planets.
`);
const BH2=L(`
SUP—|Anthropologist Sefa Mensah's fieldwork—conducted over eight years in fishing villages along the Gulf of|Guinea|shows how local trade networks adapted to changes in fish populations.
SV|The hundreds of small clay tablets recovered from the palace's|archive|record taxes paid in grain, oil, and wool.
IC|The Sahara was not always a|desert|roughly six thousand years ago, it was covered with grasslands and dotted with lakes.
COL|Linguist Omar Faris identified a key feature that distinguishes the two|dialects|the way speakers pronounce the vowel sound at the end of certain verbs.
CA|The mining town was abandoned in the early|1900s|nevertheless|many of its buildings remain remarkably well preserved.
SUP,|The octopus, whose arms contain about two-thirds of its|neurons|can solve problems that challenge many vertebrates.
SV|The research conducted by ecologists at several universities in Brazil and|Peru|suggests that the rain forest is becoming less able to absorb carbon.
INTRO|By comparing the growth rings of ancient trees with historical weather|records|climate scientists can reconstruct droughts that occurred centuries ago.
SUP(|The pyramid's internal chambers (some of which were not discovered until the twentieth|century|are connected by narrow, steeply sloping passages.
IC|The composer wrote music for films as well as for the concert|hall|she saw no reason to treat the two kinds of work differently.
SV|The novelist Tsitsi|Moyo|writes about the experiences of young people moving from rural villages to large cities.
CA|The initial results of the clinical trial were|promising|however|the researchers noted that larger studies would be needed to confirm them.
SUP—|The bridge's unusual shape—a long, gentle curve rather than a straight|span|allows it to withstand strong winds from the bay.
COL|Historians have identified the primary reason the trade route was|abandoned|the silting of the harbor that served as its main port.
SV|Each of the more than three hundred species of hummingbird found in the|Americas|has a beak shaped to feed on particular types of flowers.
IC|The city's population declined sharply after the factory|closed|within a decade, nearly a third of its residents had moved away.
SUP,|The potter, whose glazes are made from ash collected from her own wood-burning|kiln|has developed colors that no commercial glaze can replicate.
INTRO|Recognizing that many residents lacked reliable internet|access|the library began lending wireless hotspots along with books.
CA|The rocks at the site contain minerals that form only in the presence of|water|therefore|scientists believe a lake once filled the crater.
SV|The playwright's decision to set the entire drama in a single|room|heightens the sense of tension among the characters.
SUP(|The bat's echolocation calls (which are too high-pitched for humans to|hear|can be recorded and analyzed using special microphones.
IC|Sharks have existed for more than four hundred million|years|they are older than trees.
COL|The architect's design addressed the site's biggest|challenge|a steep slope that made conventional foundations impractical.
SUP—|Economist Rhea Kapoor's most influential book—a study of small businesses in rural|India|argues that access to credit matters more than access to markets.
SV|The glass sculptures created by artist Dale|Chihuly|are displayed in public spaces around the world.
CA|The species breeds only once every three|years|consequently|its population recovers very slowly from declines.
INTRO|Though it appears motionless to the naked|eye|the glacier is flowing downhill at a rate of several feet per day.
IC|The ancient Maya developed a sophisticated|calendar|it tracked the movements of the Sun, the Moon, and Venus.
SUP,|The cellist, who performed the entire suite from|memory|received a standing ovation that lasted several minutes.
SV|The reports filed by the ship's captain during the long|voyage|describe storms, illnesses, and encounters with other vessels.
COLI|The team discovered why the ancient walls had survived so many|earthquakes|their stones were cut to interlock without mortar.
SUP(|The novel's narrator (an elderly woman reflecting on her childhood in|Lagos|is often unreliable about the details of her past.
CA|The plant's flowers open only at|night|accordingly|it is pollinated mainly by moths and bats.
IC|The poet wrote in both English and|Spanish|many of her poems switch between the two languages mid-line.
SV|Several of the buildings designed by architect Zaha|Hadid|feature sweeping curves that seem to defy gravity.
SUP—|The desert's most remarkable plant—a shrub whose roots reach nearly two hundred feet below the|surface|can survive years without rainfall.
INTRO|After examining the DNA of hundreds of wild|wolves|geneticists concluded that domestic dogs descended from a population that is now extinct.
IC|The coral reef is not a single|organism|it is a colony made up of thousands of tiny animals called polyps.
CA|The company's new design uses far less|plastic|moreover|the materials it does use are fully recyclable.
SUP,|The Aral Sea, once one of the largest lakes in the|world|has shrunk dramatically since the 1960s.
SV|The traditions described in the anthropologist's field|notes|include elaborate ceremonies held to mark the start of the rainy season.
COL|The historian's argument rests on a single|document|a letter written by the king's advisor in 1523.
SUP(|The museum's oldest artifact (a carved bone flute found in a cave in southern|Germany|is more than forty thousand years old.
IC|The comet returns to the inner solar system every seventy-six|years|its next appearance is expected in 2061.
SV|The students who conducted the water-quality survey of the|lake|presented their findings to the town council.
CA|The author's early stories were largely|ignored|later|critics hailed them as groundbreaking.
SUP—|The orchestra's most ambitious project—a performance of all nine Beethoven symphonies in a single|week|sold out within hours.
INTRO|Seeking to understand why some forests recover quickly from|fire|ecologist Priya Nair compared burned sites across three continents.
IC|The lake's water is unusually|salty|few fish can survive there.
SUP,|The diarist, whose journals span more than six|decades|recorded daily life in the village in remarkable detail.
COL|The chef's approach to cooking is|simple|using only ingredients that can be found within fifty miles of her restaurant.
SV|The instruments aboard the spacecraft that launched in|2021|are designed to measure the temperature of distant planets.
CA|Early versions of the vaccine required constant|refrigeration|in contrast|the new version remains stable at room temperature.
SUP(|The author's grandmother (who emigrated from Korea in the|1950s|is the model for the novel's central character.
IC|Many of the city's streets follow the paths of old cattle|trails|this explains why they curve and intersect at odd angles.
SV|The engineer Lillian|Gilbreth|pioneered the study of how workplaces could be designed to reduce fatigue.
SUP—|The ruins of the ancient port—now buried beneath several meters of|silt|were located using ground-penetrating radar.
INTRO|Although native to the forests of Southeast|Asia|the plant is now grown commercially around the world.
CA|The tax was intended to reduce|pollution|however|some economists argue that it has had little effect.
COLI|The study revealed an unexpected benefit of urban|gardens|they lowered local air temperatures by several degrees.
SUP,|The sea star, which has no brain and no|blood|uses a system of water-filled canals to move.
SV|The portraits painted by Kehinde|Wiley|often place contemporary subjects in poses borrowed from classical European art.
IC|The river changes course every few|decades|old maps of the region are often inaccurate.
CA|The structure looks fragile from a|distance|in fact|it was built to withstand winds of more than one hundred miles per hour.
SUP(|The town's annual harvest festival (first held in|1889|is one of the oldest continuous celebrations in the state.
INTRO|Facing a shortage of skilled|workers|the company partnered with local colleges to create a training program.
SV|The film's slow pacing and long, silent|scenes|demand patience from viewers.
SUP—|The manuscript's marginal notes—written in at least three different|hands|suggest that it passed through several owners.
IC|The museum does not display the original|map|it is too fragile to be exposed to light for long periods.
COLI|The engineers' solution was|ingenious|they used the building's own weight to stabilize it against earthquakes.
CA|The bird cannot|fly|nevertheless|it can run at speeds of up to thirty miles per hour.
SUP,|The glacier, which once reached the edge of the|town|now ends more than two miles up the valley.
SV|Many of the words used by sailors in the nineteenth|century|have entered everyday English.
IC|Octopuses have three|hearts|two pump blood through the gills, and one pumps it through the rest of the body.
INTRO|In her memoir about growing up on a cattle|ranch|the author describes the harsh beauty of the Montana landscape.
SUP(|The mathematician's proof (which runs to more than two hundred|pages|took other scholars years to verify.
COLI|The data pointed to one|conclusion|the new policy had reduced traffic accidents in the city's busiest intersections.
SV|The cedar planks used to build the canoes of the Pacific|Northwest|were split from living trees without cutting them down.
CA|The museum's collection includes thousands of|photographs|however|only a small fraction are on display at any time.
SUP—|The volcano's most recent eruption—a relatively small event in|1980|reshaped the surrounding landscape dramatically.
IC|The journalist spent two years researching the|story|she interviewed more than one hundred sources.
`);
const BH3=L(`
SUP—|The cathedral's stained-glass windows—removed and hidden in the countryside during the|war|were reinstalled piece by piece in 1946.
SV|The narrow-gauge railway that once carried copper ore down from the|mines|now transports tourists through the canyon.
IC|The bird builds its nest from mud and|saliva|the finished structure can last for several breeding seasons.
CA|The novel's first edition sold only a few hundred|copies|however|a paperback reissue decades later became a bestseller.
SUP,|The kākāpō, a flightless parrot native to New|Zealand|is one of the heaviest parrots in the world.
INTRO|Intrigued by reports of glowing mushrooms in the|forest|mycologist Aroha Ngata spent several nights documenting them.
SUP(|The sculptor's largest work (a steel spiral nearly forty feet|tall|stands at the entrance to the city's botanical garden.
SV|The findings reported by marine biologist Elena Rossi and her|colleagues|indicate that some coral species can adapt to warmer water.
COL|The translator faced a difficult|choice|preserving the poem's rhyme scheme or preserving its literal meaning.
IC|The ancient Egyptians used papyrus for writing as early as 3000|BCE|the plant grew abundantly along the banks of the Nile.
SUP—|The company's breakthrough product—a battery that can be recharged in under five|minutes|has attracted interest from automakers around the world.
CA|The region receives almost no|rainfall|nevertheless|its farmers grow crops using water from ancient underground channels.
SV|The sound recordings made by folklorist Zora Neale|Hurston|preserve songs and stories from communities across the American South.
INTRO|While studying the behavior of honeybees in|flight|physicist Lena Strauss discovered that the insects adjust their wingbeats to changing wind conditions.
SUP,|The historian, whose books have reshaped how scholars view the early colonial|period|spent years working in archives across three continents.
IC|The mountain pass is open only from July to|September|heavy snow blocks it for the rest of the year.
SUP(|Venus (the second planet from the|Sun|is the hottest planet in the solar system, even though Mercury is closer to the Sun.
SV|The hundreds of letters exchanged between the two|scientists|reveal a friendship that lasted more than forty years.
CA|The species was once common throughout the|region|today|it survives only in a few isolated valleys.
COLI|The engineers discovered why the tower was|leaning|its foundation had been built on a layer of soft clay.
SUP—|The settlement's most striking feature—a network of canals stretching for more than twenty|miles|was built without the use of metal tools.
IC|The chemist's experiment did not go as|planned|it led to the accidental discovery of a useful new material.
INTRO|Known for her fearless reporting on corruption in the|1920s|journalist Ida Reyes inspired a generation of investigative writers.
SUP,|The blue-footed booby, a seabird found along the Pacific coast of the|Americas|displays its bright feet during an elaborate courtship dance.
SV|The students whose photographs won the county's annual|competition|will have their work displayed at the public library.
CA|The test results were|inconclusive|therefore|the researchers decided to repeat the experiment with a larger sample.
SUP(|The author's unfinished novel (discovered among her papers after her death in|1987|was finally published last year.
COL|The orchestra's program featured works by a single|composer|Florence Price, whose symphonies had been rarely performed for decades.
IC|Emperor penguins breed during the Antarctic|winter|the males incubate the eggs on their feet for about two months.
SV|The clay soldiers buried near the tomb of China's first|emperor|number in the thousands.
SUP—|The lake's unusual color—a vivid pink caused by salt-loving|algae|attracts photographers from around the world.
CA|The manuscript was badly damaged by|fire|nevertheless|scholars were able to recover most of its text using special imaging techniques.
INTRO|To determine how long the ancient settlement had been|occupied|archaeologists analyzed layers of ash from its hearths.
SUP,|The documentary, which was filmed over the course of a full|year|captures the changing seasons in a remote mountain village.
IC|Some species of bamboo flower only once every hundred|years|when they do, all plants of the species bloom at roughly the same time.
SV|The ideas presented in the philosopher's final|book|continue to influence debates about ethics and technology.
SUP(|The city's first skyscraper (completed in|1885|was only ten stories tall.
CA|The recipe originated in southern|Italy|later|it spread throughout Europe and the Americas.
COLI|The study's results were|clear|students who slept at least eight hours performed better on memory tests.
SUP—|The novel's protagonist—a young woman who inherits a failing vineyard in|Chile|must decide whether to sell the land or save it.
IC|The glacier's meltwater feeds several major|rivers|millions of people depend on it for drinking water.
INTRO|Although the painting is small, measuring only ten inches|across|it contains an astonishing amount of detail.
SV|The remains of the ancient ship discovered off the coast of|Turkey|include jars that once held olive oil and wine.
SUP,|The narwhal, a whale known for its long spiral|tusk|lives in the icy waters of the Arctic.
CA|The poet's early work was formal and|traditional|in contrast|her later poems abandoned rhyme and regular meter.
IC|The first computers were enormous|machines|some filled entire rooms and weighed many tons.
SUP(|The river's source (a small glacial lake high in the|Andes|was not identified until the twentieth century.
SV|The strict rules that governed the guild's|members|set prices, wages, and standards of quality.
COL|The scientist's hypothesis was based on one key|observation|the frogs called more frequently after heavy rains.
SUP—|The playwright's final work—a comedy set in a crowded boarding house in 1920s|Chicago|was never performed during her lifetime.
INTRO|Having survived the long sea|voyage|the settlers faced the even greater challenge of their first winter.
IC|The desert's sand dunes move several meters each|year|roads and buildings must sometimes be relocated.
CA|The survey found widespread support for the new|park|accordingly|the city council approved its funding.
SUP,|The guitarist, whose playing blends flamenco and|blues|has toured with musicians from around the world.
SV|Artifacts recovered from the shipwreck off the coast of|Florida|are now on display at the state museum.
SUP(|The company's founder (who had no formal training in|engineering|designed the first prototype by hand.
IC|Sunflowers track the sun across the sky when they are|young|mature sunflowers face east permanently.
COLI|The historian's new evidence settled a long-running|debate|the treaty had been signed months earlier than previously thought.
SUP—|The museum's new wing—designed by an architect known for her use of natural|light|will open to the public next spring.
CA|The species can survive in freezing|temperatures|moreover|it can go months without food.
INTRO|Because the ancient text was written without spaces between|words|translators must carefully determine where each word begins and ends.
SV|The old wooden boats moored in the village|harbor|are still used by local fishers.
SUP,|The naturalist, who spent three years living among the islands' seabird|colonies|wrote a detailed account of their breeding habits.
IC|The tallest trees in the world grow along the coast of northern|California|they can reach heights of more than 350 feet.
CA|The volcano has been quiet for|centuries|however|scientists continue to monitor it for signs of activity.
`);
const BH4=L(`
SUP—|The study's central finding—that children who learn two languages early show greater flexibility in problem|solving|has been replicated in several countries.
SV|The towering limestone columns that support the roof of the ancient|temple|were quarried more than fifty miles away.
IC|The explorer's journals were lost for more than a|century|they were rediscovered in 1998 in the attic of a farmhouse.
CA|The cheetah is built for|speed|however|it tires quickly and must rest after a chase.
SUP,|The muralist, whose works cover the walls of schools and hospitals across the|city|involves local residents in every stage of the design process.
INTRO|Working with a team of volunteers and a small|budget|the director restored the town's abandoned theater in just eighteen months.
SUP(|The islands' most famous residents (giant tortoises that can live for more than a|century|inspired scientists studying how species adapt to their environments.
SV|The samples of ancient air trapped in bubbles within the Antarctic|ice|provide a record of Earth's atmosphere over hundreds of thousands of years.
COL|The researchers tested two competing|explanations|that the birds were navigating by the stars or that they were following the Earth's magnetic field.
IC|Bees can recognize human|faces|in experiments, they learned to associate certain faces with sugar rewards.
CA|The initial design of the building was|rejected|instead|the city chose a proposal that preserved the historic facade.
SUP—|The archaeologists' most surprising discovery—a collection of children's toys carved from|bone|offered a rare glimpse into daily life at the settlement.
SV|The economist Esther|Duflo|has used field experiments to study the effects of policies aimed at reducing poverty.
INTRO|Rather than relying on traditional|surveys|the researchers analyzed millions of anonymous social media posts.
SUP,|The leafcutter ant, which grows its own food in underground|gardens|cultivates a fungus that feeds the entire colony.
IC|The painter's early canvases are dark and|somber|her later works are filled with bright, joyful color.
CA|The town's water supply had become|unreliable|consequently|residents voted to build a new reservoir.
SUP(|Pluto (which was classified as a planet from 1930 to|2006|is now considered a dwarf planet.
COLI|The scientists' conclusion was|surprising|the tiny fish had traveled more than a thousand miles to reach the reef.
SV|The vivid descriptions of the city's streets in the novel's opening|chapter|immediately draw readers into the story.
SUP—|The river's lower course—a slow, meandering stretch lined with|wetlands|provides habitat for hundreds of bird species.
IC|The author wrote the entire novel by|hand|she did not own a typewriter until she was in her forties.
INTRO|Despite its small|size|the hummingbird's heart beats more than a thousand times per minute during flight.
CA|The ancient bridge has withstood floods for nearly two thousand|years|in fact|it is still used by pedestrians today.
SUP,|The conductor, who had studied the score for|months|led the orchestra without looking at the sheet music once.
SV|The peculiar markings carved into the walls of the|cave|have puzzled researchers for decades.
SUP(|The novel's title (taken from a line in a traditional|lullaby|reflects its focus on childhood memories.
IC|The Dead Sea is so salty that swimmers easily|float|its salt content is nearly ten times that of the ocean.
COL|The chef credits her success to one|habit|tasting every dish before it leaves the kitchen.
CA|The first attempt to climb the mountain ended in|failure|nevertheless|the team returned the following year and reached the summit.
SUP—|The instrument's distinctive sound—a low, resonant hum produced by a vibrating metal|tongue|has made it popular with meditation teachers.
SV|The plans drawn up by the city's original|surveyors|called for wide avenues and numerous public squares.
INTRO|Though largely forgotten|today|the inventor held more than two hundred patents.
IC|The museum's largest gallery is devoted to a single|painting|the enormous canvas covers an entire wall.
SUP,|The platypus, one of only a few mammals that lay|eggs|is native to eastern Australia.
CA|The data suggested a link between diet and|sleep|however|the researchers cautioned that the study could not prove cause and effect.
SUP(|The orchestra's oldest instrument (a cello made in Italy in|1710|is played only on special occasions.
SV|The dozens of tiny islands scattered across the|bay|are home to colonies of nesting seabirds.
COLI|The inspectors quickly identified the problem with the|dam|water was seeping through cracks at its base.
IC|The ancient Greeks built their theaters into|hillsides|the natural slope provided seating and improved the acoustics.
SUP—|The company's most popular product—a folding bicycle that fits in a|backpack|was designed by a college student.
CA|The painter worked slowly and|meticulously|as a result|she completed only a few canvases each year.
INTRO|Founded in 1636 as a small school for training|ministers|the college has grown into one of the country's major universities.
SUP,|The glacier's meltwater, which flows into dozens of mountain|streams|supplies drinking water to several towns in the valley below.
SV|The poet Joy|Harjo|served three terms as the United States Poet Laureate.
IC|The mathematician's proof was only two pages|long|it solved a problem that had puzzled scholars for decades.
SUP(|The river's name (which means "swift water" in the local|language|reflects the strength of its current.
CA|The island has no natural|predators|consequently|its birds never developed a fear of humans.
SUP—|The festival's centerpiece—a parade of boats decorated with thousands of|lanterns|draws visitors from across the region.
SV|The hand-drawn maps made by early explorers of the|region|contain many errors but also valuable details.
COL|The archaeologists found something unexpected inside the|jar|a small bronze mirror wrapped in linen.
INTRO|After decades of|decline|the city's population has begun to grow again.
`);
const BH5=L(`
SUP—|The manuscript's author—identified only by the initials "M. R." on its title|page|may have been a nun living in a convent near Lyon.
SV|The wind turbines installed along the ridge above the|town|generate enough electricity to power several thousand homes.
IC|The novelist published under a pen|name|few readers knew her true identity until after her death.
CA|The herbal remedy has been used for|centuries|however|its effectiveness has never been confirmed in controlled studies.
SUP,|The mangrove, a tree that thrives in salty coastal|waters|protects shorelines from erosion during storms.
INTRO|Using satellite images taken over a period of thirty|years|geographers mapped how the river's delta has shifted.
SUP(|The artist's studio (a converted barn on the edge of a wheat|field|is now open to visitors as a museum.
SV|The steep stone steps leading up to the monastery's|entrance|were carved directly into the mountainside.
COL|The historian points to a single piece of|evidence|a receipt showing that the ship's cargo had been paid for in advance.
IC|Many desert animals are active only at|night|the daytime heat would quickly dehydrate them.
CA|The orchestra could not afford a permanent concert|hall|instead|it performed in churches, schools, and community centers across the city.
SUP—|The scientist's most famous experiment—in which she grew plants in complete|darkness|demonstrated how seedlings search for light.
SV|The journalist Nellie|Bly|traveled around the world in seventy-two days in 1889 and 1890.
INTRO|In contrast to earlier|studies|the new research found no link between screen time and sleep quality.
SUP,|The elephant seal, which can dive to depths of more than a|mile|holds its breath for up to two hours.
IC|The city was rebuilt after the|earthquake|its new buildings were designed to sway rather than crack.
CA|The sculpture appears to be made of|marble|in fact|it is carved from a lightweight foam and painted to look like stone.
SUP(|The country's national anthem (written by a schoolteacher in|1891|was officially adopted in 1920.
SV|The costumes worn by the actors in the festival's opening|performance|were sewn by volunteers from the community.
COLI|The farmers noticed a striking|pattern|fields planted near hedgerows produced larger harvests.
SUP—|The bird's song—a rapid series of notes that rises and falls in|pitch|can be heard more than a mile away.
IC|The old railway line was converted into a walking|trail|it now attracts thousands of hikers and cyclists each year.
INTRO|Although he trained as a|lawyer|the author never practiced law and devoted his life to writing.
CA|The species' habitat has shrunk|dramatically|as a result|conservationists have begun breeding the animals in captivity.
SUP,|The bristlecone pine, which grows in the mountains of the American|West|is among the oldest living things on Earth.
SV|The dozens of clay pots found buried beneath the old house's|floor|contained seeds from crops grown centuries ago.
SUP(|The poem's final stanza (which consists of a single|line|has been interpreted in many different ways.
IC|Some mushrooms glow in the|dark|the light they produce may attract insects that spread their spores.
COL|The museum's new exhibit is organized around a simple|idea|the history of the city as told through its everyday objects.
CA|The first bridge across the river was made of|wood|later|it was replaced by a much stronger stone structure.
SUP—|The city's oldest market—a covered hall where merchants have sold spices for four hundred|years|is undergoing a major renovation.
SV|The geologist Marie|Tharp|created some of the first detailed maps of the ocean floor.
INTRO|Inspired by the patterns of frost on her|window|the designer created a line of fabrics with delicate branching shapes.
SUP,|The seahorse, one of the few animals in which the male carries the developing|young|uses its curled tail to cling to seagrass.
IC|The author's letters are full of sketches and|doodles|she often illustrated her descriptions of places she visited.
CA|The tax was unpopular when it was first|introduced|nevertheless|it remained in place for more than fifty years.
SUP(|The valley's vineyards (some of which have been farmed by the same families for|generations|produce grapes prized by winemakers.
SV|The strange, high-pitched sounds recorded deep beneath the|ocean|were eventually traced to a species of whale.
COLI|The inspectors reached a firm|conclusion|the fire had started in the building's old electrical wiring.
SUP—|The novel's final chapter—set thirty years after the events of the|story|reveals what became of each character.
IC|The river freezes solid in|winter|residents use it as a road to travel between villages.
INTRO|Because the fossil was found in rocks more than 400 million years|old|it offers clues about some of the earliest animals to live on land.
CA|The plan would reduce traffic|downtown|however|it would also increase congestion on nearby highways.
SUP,|The quilt, which was stitched by a group of women over the course of two|years|tells the history of their town in fabric.
`);
assign([['02871a0d',1],['04bfd364',1],['148be4da',1],['155239cf',1],['1f39ab8b',1],['261f4ca6',1],['26c8c88c',1],['39ac6498',1],['4565a53c',1],['486f03da',1],['4b0c7b62',1],['4b795d5a',1],['577b09fa',1],['5aa1fffd',1],['60713427',1],['60dd03bc',1],['64a40675',1],['667a0587',1],['6997261f',1],['6b49f5f1',1],['6fdddabf',1],['6fece68e',1],['70ced8dc',1],['72b3db98',1],['75eb5242',1],['7b950fc2',1],['831b55ec',1],['8459dc2f',1],['85b8b9c5',1],['89ab0d46',1],['8a3998f1',1],['8b002b08',1],['8e054a64',1],['900b87a4',1],['9091458d',1],['91fbd59d',1],['93e42194',1],['96499989',1],['96953201',1],['9902d2de',1],['9f0ac61d',1],['a1e0c981',1],['a2293b3f',1],['a466679a',1],['a7c85001',1],['a7fdf862',1],['aab78b25',1],['b0115ef6',1],['b0a525be',1],['b35cefb7',1],['b5ff8f8e',1],['b6de636f',1],['bda63fb2',1],['c88d6301',1],['cabe71d4',1],['cb9c006c',1],['ce81d0b7',1],['d5710c15',1],['d75d57a0',1],['dddfa043',1],['de55ec71',1],['e15c50b2',1],['e8ea607a',1],['ea8f4658',1],['eb03096e',1],['ed7a1c14',1],['eef91a50',1],['f2eaaf5d',1],['f51712ec',1],['fa07bcb6',1],['ff4cdc8e',1],['ffea47e1',1],['01a32c84',2],['083a35dc',2],['0f39b19c',2],['12013e06',2],['145d5ca7',2],['1aa3f174',2],['267a13e2',2],['2b512e65',2],['2c84f96a',2],['333b2b65',2],['33a33faa',2],['36868920',2],['3ed5ebb4',2],['403d7bb5',2],['40c3589d',2],['432b1ede',2],['4ba99a6f',2],['548f4956',2],['5cc85f01',2],['62edf138',2],['6df020e6',2],['74ce2f05',2],['77e06a09',2],['7f226b4b',2],['7f48b098',2],['82a76537',2],['83c9c503',2],['870ae7ec',2],['8790d061',2],['8999c0c5',2],['89fbc3eb',2],['8f6d6ae6',2],['a12e3b8a',2],['a153ad6a',2],['a3e87535',2],['a421f749',2],['a427a52c',2],['a5079e0d',2],['ac5536c1',2],['ace95f84',2],['ad046778',2],['aecdb820',2],['b1e8b87f',2],['b3b3e7a0',2],['b6560e5a',2],['be34a3df',2],['c21df211',2],['c3397d25',2],['c8540a5b',2],['cdbbbf94',2],['cfe23776',2],['d073983d',2],['d198997b',2],['da53d726',2],['e2f77ae7',2],['fcab3630',2],['fcaff694',2],['fe41f258',2],['05a14e18',3],['0a114526',3],['0b005ae2',3],['0fa289a7',3],['109d5bbb',3],['13fcf575',3],['1724dac2',3],['1b97cce9',3],['1ee4485c',3],['21e58a83',3],['235c8338',3],['2afe376b',3],['2bb7416a',3],['2c4cd76d',3],['2c9c6ca9',3],['2fd05c15',3],['3a2d77d7',3],['3fee46f2',3],['41f826fe',3],['435809d8',3],['4b424102',3],['4dcedc31',3],['5670a657',3],['59094d87',3],['594b4a94',3],['59a246dc',3],['5aa171de',3],['5aae2475',3],['5bed774c',3],['5cc69ee1',3],['5ee7fb04',3],['5ef9fc48',3],['5f19d8c8',3],['603755a5',3],['615f001e',3],['6181924a',3],['62120607',3],['626a1642',3],['67667d72',3],['6d4b2e1e',3],['6e071432',3],['6ea8c23f',3],['6fac7f45',3],['707461d8',3],['73a6603c',3],['78b88c04',3],['78e978b5',3],['790fc366',3],['7ce4ee13',3],['7e37affc',3],['80aa7690',3],['81f43b85',3],['83898524',3],['84658166',3],['8772475b',3],['886dc9f9',3],['8a264a54',3],['8d00cd7c',3],['92f309b2',3],['940ff6f7',3],['952fd392',3],['9579581e',3],['960dec02',3],['995cdfb9',3],['9c3630b9',3],['9d4a701b',3],['a05cc490',3],['a872c60a',3],['a8fa749a',3],['a9e5b788',3],['aaa1907f',3],['aab74a3b',3],['aacddbd8',3],['adf210e7',3],['b15724fc',3],['b771d175',3],['ba8ebf49',3],['bb4557cf',3],['be37d4ae',3],['c04e9136',3],['c06af4d8',3],['c101fc44',3],['c15069eb',3],['c468db1c',3],['c49e946e',3],['d435156c',3],['d4fe8f03',3],['db24ecc9',3],['e3c1b4f7',3],['e41018de',3],['e67f9967',3],['e76e74e8',3],['e7afd0a1',3],['e9aee0d8',3],['eb95235b',3],['f30a478e',3],['f45ae404',3],['f4f8e2e5',3],['f78997cf',3],['f868d438',3],['fa36d803',3],['fba5d8d1',3],['fdb16e20',3]],{1:[...BE,...BE2],2:[...BM,...BM2,...BM3],3:[...BH,...BH2,...BH3,...BH4,...BH5]},make);
})();
