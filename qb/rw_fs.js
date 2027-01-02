/* Question-bank set: Form, Structure, and Sense (Standard English Conventions).
   Three new questions for each source item, matched to its difficulty.
   Each line: tag | detail | sentence with {correct*|wrong|wrong|wrong}
   sv   | sg:subject or pl:subject   (subject-verb agreement)
   pron | sg:antecedent or pl:antecedent (pronoun agreement)
   tense| why that tense fits
   poss | form needed;why           (plurals and possessives)
   fin  | -                         (the sentence needs a finite main verb)
   mod  | who or what the opening phrase describes */
(()=>{const{shuffle,W,add,assign}=RX;
const Q='Which choice completes the text so that it conforms to the conventions of Standard English?';
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const make=(src,l,line)=>{const i1=line.indexOf('|'),i2=line.indexOf('|',i1+1);const t=line.slice(0,i1),m=line.slice(i1+1,i2),s=line.slice(i2+1);
 const a=s.indexOf('{'),b=s.indexOf('}');if(a<0||b<0)throw new Error('no options: '+line);
 const opts=s.slice(a+1,b).split('|');const c=opts.find(o=>o.endsWith('*')).slice(0,-1);const ds=opts.filter(o=>!o.endsWith('*'));
 if(ds.length!==3)throw new Error('need 3 wrong: '+line);
 const p=s.slice(0,a)+'______'+s.slice(b+1);let right,wrong;
 if(t==='sv'){const[n,subj]=[m.slice(0,2),m.slice(3)];right=`The subject of this verb is ${n==='pl'?'plural':'singular'} ("${subj}"), so the ${n==='pl'?'plural':'singular'} verb "${c}" is needed.`;wrong=ds.map(d=>`"${d}" is ${n==='pl'?'singular':'plural'}, so it doesn't agree with "${subj}."`)}
 else if(t==='pron'){const[n,ant]=[m.slice(0,2),m.slice(3)];right=`The pronoun refers to "${ant}," which is ${n==='pl'?'plural':'singular'}, so "${c}" is correct.`;wrong=ds.map(d=>`"${d}" doesn't agree in number with "${ant}."`)}
 else if(t==='tense'){right=`${cap(m)}, so "${c}" is the correct verb form.`;wrong=ds.map(d=>`"${d}" doesn't fit the time frame the sentence sets up.`)}
 else if(t==='poss'){const[need,why0]=m.split(';');right=`The blank needs the ${need} because ${why0}, so "${c}" is correct.`;wrong=ds.map(d=>`"${d}" isn't the ${need}.`)}
 else if(t==='fin'){right=`The sentence needs a main verb for its subject, and "${c}" provides one.`;wrong=ds.map(d=>`"${d}" isn't a main (finite) verb, so the sentence would be left without one.`)}
 else if(t==='mod'){right=`The opening phrase describes ${m}, so ${m} must come immediately after it.`;wrong=ds.map(d=>`This choice puts something other than ${m} right after the opening phrase, creating a dangling modifier.`)}
 else throw new Error('tag '+t);
 add(src,'Standard English Conventions',l,'Form, Structure, and Sense',p,Q,[c,...ds],W(right,wrong))};
const L=s=>s.trim().split('\n').map(t=>t.trim()).filter(Boolean);
const FE=L(`
sv|pl:cookies|The cookies that Grandma baked for the school fair {were*|was|is|has been} gone within an hour.
pron|pl:the students|After the field trip, the students wrote about what {they*|he or she|it|one} had learned at the museum.
tense|the sentence describes something that happened in 1885|In 1885, the town {built*|builds|will build|is building} its first public library.
poss|singular possessive;the tail belongs to one dog|The {dog's*|dogs|dogs'|dogs's} tail wagged as soon as its owner walked through the door.
fin|-|The small wooden boat, painted bright blue and yellow, {floated*|floating|to float|having floated} gently in the harbor.
sv|sg:box|The box of old photographs in the attic {contains*|contain|are containing|have contained} pictures of the family's first house.
pron|sg:the museum|The museum recently added a new wing to {its*|their|it's|they're} building.
tense|the sentence describes an ongoing present habit ("every morning")|Every morning, Dara {walks*|walked|will have walked|had walked} her dog around the lake before school.
poss|plural possessive;the uniforms belong to several players|The {players'*|player's|players|players's} uniforms were washed after the muddy game.
sv|pl:flowers|The flowers in the garden behind the library {bloom*|blooms|has bloomed|is blooming} every spring.
fin|-|The students in the science club {built*|building|to build|having built} a model rocket for the competition.
pron|pl:the team members|The team members celebrated {their*|its|his or her|it's} victory with a pizza party.
tense|the sentence describes a future event ("next summer")|Next summer, the family {will travel*|traveled|has traveled|had traveled} to visit relatives in Peru.
sv|sg:list|The list of supplies for the camping trip {is*|are|were|have been} posted on the classroom door.
poss|possessive pronoun;the nest belongs to the bird|The bird built {its*|it's|its'|their} nest in the branches of the old oak tree.
mod|the young pianist|Practicing for hours every day, {the young pianist improved quickly*|the improvement of the young pianist was quick|quick improvement was made by the young pianist|the young pianist's skills quickly improved}.
sv|pl:students|The students in Mr. Park's history class {are*|is|was|has been} writing reports about ancient Egypt.
tense|the sentence describes a completed action last week|Last week, the art club {painted*|paints|will paint|is painting} a mural on the cafeteria wall.
pron|sg:the company|The company announced that {it*|they|them|those} would open a new store downtown.
fin|-|A large flock of geese {flew*|flying|to fly|having flown} over the lake on its way south.
sv|pl:bikes|The bikes parked outside the library {belong*|belongs|has belonged|is belonging} to students from the nearby school.
poss|plural noun (not possessive);the sentence simply refers to more than one volunteer|Several {volunteers*|volunteer's|volunteers'|volunteers's} helped clean the beach after the storm.
tense|the sentence describes an action that began in the past and continues now ("since 2010")|Since 2010, the bakery {has sold*|sold|will sell|sells} more than a million loaves of bread.
sv|sg:painting|The painting of sunflowers that hangs in the hallway {was*|were|are|have been} created by a student.
pron|pl:the birds|The birds gathered twigs and grass to build {their*|its|his or her|it's} nests.
fin|-|The old stone bridge over the river {carries*|carrying|to carry|having carried} hundreds of cars every day.
mod|Kai|Excited about the trip, {Kai packed his suitcase a week early*|the suitcase was packed by Kai a week early|a week early, Kai's suitcase was packed|Kai's suitcase was packed a week early}.
sv|pl:apples|The apples in the basket on the kitchen counter {are*|is|was|has been} ripe.
tense|the sentence describes a completed past action ("yesterday")|Yesterday, the students {visited*|visit|will visit|are visiting} the aquarium.
poss|singular possessive;the rules belong to one school|The {school's*|schools|schools'|school} rules require students to wear closed-toe shoes in the science lab.
pron|sg:the orchestra|The orchestra performed {its*|their|it's|they're} final concert of the season on Sunday.
sv|sg:group|A group of tourists {was*|were|are|have been} taking photos in front of the fountain.
fin|-|Maya, who loves to draw, {designed*|designing|to design|having designed} the poster for the school play.
tense|the sentence describes something happening right now|Right now, the chef {is preparing*|prepared|had prepared|will have prepared} a special dinner for the guests.
sv|pl:books|The books on the top shelf {are*|is|was|has been} too high for younger children to reach.
poss|possessive pronoun;the owners of the house are the Lees|The Lees painted {their*|there|they're|they'd} house a bright shade of yellow.
pron|pl:the trees|The trees lost {their*|its|it's|his or her} leaves early this year because of the dry summer.
mod|the hikers|Tired after the long climb, {the hikers rested at the top of the hill*|the top of the hill was where the hikers rested|a rest was taken by the hikers at the top of the hill|the hikers' rest came at the top of the hill}.
sv|sg:collection|The collection of seashells in the museum {includes*|include|are including|have included} shells from every continent.
tense|the sentence describes a completed past action in 1969|In 1969, astronauts {walked*|walk|will walk|are walking} on the Moon for the first time.
fin|-|The tall lighthouse at the edge of the cliff {guides*|guiding|to guide|having guided} ships safely into the harbor.
poss|plural possessive;the nests belong to many birds|The {birds'*|bird's|birds|birds's} nests were hidden among the thick leaves.
sv|pl:windows|The windows in the old classroom {were*|was|is|has been} replaced last summer.
pron|sg:the city|The city plans to expand {its*|their|it's|they're} bus service next year.
tense|the sentence describes a habitual present action ("usually")|The bakery usually {opens*|opened|had opened|will have opened} at six in the morning.
sv|sg:student|Each student in the class {has*|have|are having|were having} a locker near the gym.
fin|-|The children playing in the park {laughed*|laughing|to laugh|having laughed} as they chased the bubbles.
mod|Rosa|While walking to school, {Rosa saw a deer cross the road*|a deer crossed the road in front of Rosa|the road was crossed by a deer as Rosa watched|a deer was seen by Rosa crossing the road}.
poss|singular possessive;the owner is one child|The {child's*|childs|childs'|children} bicycle was left outside in the rain.
sv|pl:dogs|The two dogs next door {bark*|barks|has barked|is barking} whenever someone rings the doorbell.
tense|the sentence describes a future plan ("tomorrow")|Tomorrow, the school {will hold*|held|has held|had been holding} its annual science fair.
pron|pl:the parents|The parents brought snacks for {their*|its|his or her|it's} children's soccer game.
sv|sg:flock|A flock of pigeons {lands*|land|are landing|have landed} in the square every afternoon.
fin|-|The museum's newest exhibit {features*|featuring|to feature|having featured} dinosaur fossils from Argentina.
poss|plural noun (not possessive);the sentence simply refers to more than one tomato|The garden produced so many {tomatoes*|tomato's|tomatoes'|tomatos'} that the family gave some to their neighbors.
tense|the sentence describes an action completed before another past action|By the time the rain started, the team {had finished*|finishes|will finish|has finished} practice.
sv|pl:players|The players on the basketball team {practice*|practices|has practiced|is practicing} every day after school.
pron|sg:the restaurant|The restaurant is famous for {its*|their|it's|they're} spicy noodle soup.
mod|the cat|Curled up in a sunny spot on the windowsill, {the cat slept all afternoon*|the afternoon passed with the cat asleep|sleep came to the cat all afternoon|the cat's afternoon was spent sleeping}.
sv|sg:bowl|The bowl of ripe peaches on the table {smells*|smell|are smelling|have smelled} sweet.
tense|the sentence describes an action in progress at a specific past moment|When the phone rang, Leo {was reading*|reads|will be reading|is reading} a mystery novel.
fin|-|The tiny hummingbird {hovered*|hovering|to hover|having hovered} next to the red flowers.
poss|singular possessive;the bakery belongs to one woman|The {woman's*|womans|womens'|women's} bakery is known for its cinnamon rolls.
sv|pl:cars|The cars in the parking lot {were*|was|is|has been} covered with snow this morning.
pron|pl:the volunteers|The volunteers wore bright vests so that {they*|it|he or she|one} would be easy to see.
tense|the sentence describes a completed action earlier today|This morning, Sam {fed*|feeds|will feed|is feeding} the chickens before breakfast.
sv|sg:team|The team of engineers {is*|are|were|have been} designing a new bridge for the city.
fin|-|Sofia's grandfather, a retired carpenter, {builds*|building|to build|having built} birdhouses in his garage.
mod|the children|Laughing loudly, {the children ran across the playground*|the playground was crossed by the children|running across the playground were the children's activities|the children's laughter ran across the playground}.
poss|possessive pronoun;the book belongs to you|Is this notebook on the table {yours*|your's|yours'|you're}?
sv|pl:lights|The lights along the path {turn*|turns|has turned|is turning} on automatically at sunset.
tense|the sentence describes a completed action in 1903|In 1903, the Wright brothers {flew*|fly|will fly|are flying} the first powered airplane.
pron|sg:the club|The chess club holds {its*|their|it's|there} meetings in room 204.
sv|sg:jar|The jar of coins on Mia's desk {is*|are|were|have been} almost full.
fin|-|The large oak tree near the school entrance {provides*|providing|to provide|having provided} shade for students at lunch.
poss|plural possessive;the rooms belong to several children|The {children's*|childrens'|childrens|childs'} rooms are all on the second floor.
tense|the sentence describes an action that began in the past and continues now ("for ten years")|For ten years, Ms. Ortiz {has taught*|taught|will teach|teaches} science at this school.
sv|pl:stars|The stars in the night sky {seem*|seems|has seemed|is seeming} especially bright in the countryside.
pron|pl:the musicians|After the concert, the musicians packed up {their*|its|his or her|it's} instruments.
mod|the old bridge|Built more than a century ago, {the old bridge still carries cars across the river*|cars are still carried across the river by the old bridge|the river is still crossed by cars on the old bridge|cars still cross the river on the old bridge}.
sv|sg:bag|The bag of apples that Dad bought at the market {weighs*|weigh|are weighing|have weighed} five pounds.
tense|the sentence describes a completed past action ("last year")|Last year, the town {planted*|plants|will plant|is planting} two hundred trees along Main Street.
fin|-|The cat sleeping on the porch {woke*|waking|to wake|having woken} up when the mail arrived.
poss|singular possessive;the office belongs to one doctor|The {doctor's*|doctors|doctors'|doctor} office is on the third floor.
sv|pl:pages|The pages of the old book {are*|is|was|has been} yellow and fragile.
pron|sg:the bakery|The bakery donates {its*|their|it's|they're} leftover bread to a shelter every night.
`);
const FE2=L(`
sv|pl:shoes|The shoes by the front door {belong*|belongs|has belonged|is belonging} to Ava's little brother.
tense|the sentence describes a completed past event in 2012|In 2012, the library {opened*|opens|will open|is opening} a new branch on the west side of town.
poss|singular possessive;the wings belong to one butterfly|The {butterfly's*|butterflys|butterflies|butterflies'} wings were covered in bright orange spots.
fin|-|The old clock in the hallway {chimes*|chiming|to chime|having chimed} every hour.
pron|pl:the farmers|The farmers sold {their*|its|his or her|it's} vegetables at the market on Saturday.
sv|sg:basket|The basket of fresh bread on the table {was*|were|are|have been} gone before dinner started.
mod|the sailors|Tired from the long voyage, {the sailors slept soundly*|sleep came easily for the sailors|soundly was how the sailors slept|the sailors' sleep was sound}.
tense|the sentence describes a planned future event ("next month")|Next month, the students {will perform*|performed|have performed|had performed} a play about the town's history.
sv|pl:roads|The roads leading into the village {were*|was|is|has been} closed because of the snowstorm.
poss|plural possessive;the toys belong to several puppies|The {puppies'*|puppy's|puppies|puppies's} toys were scattered across the yard.
pron|sg:the school|The school celebrated {its*|their|it's|they're} one hundredth anniversary with a parade.
fin|-|Our neighbor, a talented gardener, {grows*|growing|to grow|having grown} pumpkins that weigh more than a hundred pounds.
sv|sg:stack|A stack of old newspapers {sits*|sit|are sitting|have sat} next to the fireplace.
tense|the sentence describes an action completed before another past action|Before the guests arrived, Marta {had cleaned*|cleans|will clean|has cleaned} the entire house.
sv|pl:kittens|The kittens at the animal shelter {need*|needs|has needed|is needing} loving homes.
poss|possessive pronoun;the owner is the company|The company moved {its*|it's|its'|their} headquarters to a larger building.
mod|the students|After finishing the test, {the students went outside for recess*|recess was enjoyed by the students outside|outside recess came for the students|the students' recess was outside}.
pron|pl:the birds|The birds flew south to escape the cold weather, and {they*|it|he or she|one} returned in the spring.
sv|sg:pair|The pair of boots in the window {costs*|cost|are costing|have cost} forty dollars.
tense|the sentence describes an ongoing present condition|Today, more than two million people {live*|lived|had lived|will have lived} in the city.
fin|-|The quiet library on Maple Street {offers*|offering|to offer|having offered} free homework help every afternoon.
poss|singular possessive;the paws belong to one cat|The {cat's*|cats|cats'|cat} paws left muddy prints across the kitchen floor.
sv|pl:clouds|The dark clouds over the mountains {suggest*|suggests|has suggested|is suggesting} that a storm is coming.
pron|sg:the river|The river overflowed {its*|their|it's|they're} banks after days of heavy rain.
tense|the sentence describes a completed past action ("last night")|Last night, the family {watched*|watches|will watch|is watching} a movie about space travel.
sv|sg:box|The box of crayons on the shelf {is*|are|were|have been} missing the red one.
mod|the runner|Breathing hard, {the runner crossed the finish line*|the finish line was crossed by the runner|crossing the finish line was the runner's goal|the runner's feet crossed the finish line}.
poss|plural noun (not possessive);the sentence simply refers to more than one library|Both {libraries*|library's|libraries'|librarys} in town are closed on holidays.
fin|-|The gray squirrel outside the window {gathers*|gathering|to gather|having gathered} acorns every fall.
sv|pl:cupcakes|The cupcakes that Leila made for the party {were*|was|is|has been} decorated with tiny stars.
tense|the sentence describes an action that began in the past and continues now ("since last spring")|Since last spring, Theo {has played*|played|will be playing|plays} the trumpet in the school band.
pron|pl:the children|The children put on {their*|its|his or her|it's} coats before going outside.
sv|sg:herd|A herd of cows {grazes*|graze|are grazing|have grazed} in the field beside the road.
poss|singular possessive;the report belongs to one scientist|The {scientist's*|scientists|scientists'|scientist} report described a new species of frog.
fin|-|The kind bus driver {waits*|waiting|to wait|having waited} for students who are running late.
tense|the sentence describes an action in progress at a past moment|When the power went out, the Garcias {were eating*|eat|will be eating|are eating} dinner.
sv|pl:leaves|The leaves on the maple tree {turn*|turns|has turned|is turning} red every October.
mod|Jonah|Nervous about the test, {Jonah studied late into the night*|the night was spent studying by Jonah|late into the night, Jonah's studying continued|Jonah's studying lasted late into the night}.
pron|sg:the store|The store will close {its*|their|it's|they're} doors early on Thanksgiving.
sv|sg:bottle|The bottle of water in Nia's backpack {has*|have|are having|were having} leaked onto her notebook.
poss|possessive pronoun;the owner is the tree|The old tree lost one of {its*|it's|its'|their} biggest branches during the storm.
tense|the sentence describes a completed action in 1492|In 1492, the ship {sailed*|sails|will sail|is sailing} across the Atlantic Ocean.
fin|-|The orange kitten hiding under the porch {meowed*|meowing|to meow|having meowed} softly.
sv|pl:pencils|The pencils in the cup on the desk {need*|needs|has needed|is needing} to be sharpened.
pron|pl:the actors|The actors practiced {their*|its|his or her|it's} lines before the dress rehearsal.
mod|the chef|Working quickly, {the chef prepared twenty meals in an hour*|twenty meals were prepared in an hour by the chef|an hour was all the chef's meals needed|the chef's twenty meals were prepared in an hour}.
sv|sg:bunch|A bunch of bananas {hangs*|hang|are hanging|have hung} from a hook in the kitchen.
tense|the sentence describes a future event ("in two weeks")|In two weeks, the new playground {will open*|opened|has opened|had opened} to the public.
poss|plural possessive;the cars belong to several teachers|The {teachers'*|teacher's|teachers|teachers's} cars are parked behind the school.
fin|-|A tall giraffe at the zoo {stretched*|stretching|to stretch|having stretched} its neck to reach the leaves.
sv|pl:houses|The houses on our street {have*|has|is having|was having} small front porches.
pron|sg:the team|The team won {its*|their|it's|they're} third game in a row.
tense|the sentence describes a habitual present action ("every weekend")|Every weekend, Grandpa {makes*|made|had made|will have made} pancakes for the whole family.
sv|sg:plate|The plate of cookies on the counter {was*|were|are|have been} meant for the guests.
mod|the puppy|Wagging its tail, {the puppy ran to greet its owner*|its owner was greeted by the puppy|the owner ran to greet the puppy|greeting its owner was the puppy's job}.
poss|singular possessive;the garden belongs to one neighbor|Our {neighbor's*|neighbors|neighbors'|neighbor} garden is full of roses.
fin|-|The museum guide, who knew a lot about dinosaurs, {answered*|answering|to answer|having answered} every question the students asked.
sv|pl:lamps|The lamps in the living room {give*|gives|has given|is giving} off a warm yellow light.
pron|pl:the students|The students turned in {their*|its|his or her|it's} projects on Friday.
tense|the sentence describes a completed past event ("two years ago")|Two years ago, the family {moved*|moves|will move|is moving} from Texas to Oregon.
sv|sg:crate|The crate of oranges in the truck {weighs*|weigh|are weighing|have weighed} nearly fifty pounds.
poss|possessive pronoun;the owner is the dog|The dog chewed on {its*|it's|its'|their} favorite toy.
fin|-|The loud thunder during the storm {frightened*|frightening|to frighten|having frightened} the cat.
sv|pl:trails|The hiking trails in the park {are*|is|was|has been} marked with colorful signs.
mod|the tourists|Arriving late at night, {the tourists went straight to bed*|bed was where the tourists went right away|the hotel welcomed the tourists|the tourists' bed was the first stop}.
pron|sg:the bird|The bird spread {its*|their|it's|they're} wings and flew away.
tense|the sentence describes an action completed before another past action|By the time we arrived at the theater, the movie {had started*|starts|will start|has started}.
sv|sg:bag|The bag of groceries on the back seat {is*|are|were|have been} heavy.
poss|plural noun (not possessive);the sentence simply refers to more than one bus|Three {buses*|bus's|buses'|busses'} were needed for the class trip.
fin|-|The friendly mail carrier {delivers*|delivering|to deliver|having delivered} packages to our street every afternoon.
sv|pl:kites|The colorful kites at the beach {fly*|flies|has flown|is flying} high in the strong wind.
pron|pl:the hikers|The hikers filled {their*|its|his or her|it's} water bottles at the stream.
tense|the sentence describes a completed past action ("on Saturday")|On Saturday, the club {held*|holds|will hold|is holding} a bake sale to raise money.
sv|sg:carton|A carton of eggs {costs*|cost|are costing|have cost} more than it did last year.
mod|Elena|Holding her breath, {Elena dove into the cold lake*|the cold lake was where Elena dove|the lake welcomed Elena's dive|Elena's dive into the cold lake was quick}.
poss|singular possessive;the bike belongs to one boy|The {boy's*|boys|boys'|boy} bike had a flat tire.
fin|-|The bright moon {lit*|lighting|to light|having lit} the path through the dark forest.
sv|pl:cookies|The cookies on the top shelf {are*|is|was|has been} for the party.
pron|sg:the library|The library is updating {its*|their|it's|they're} collection of science books.
tense|the sentence describes something happening right now|At the moment, the students {are taking*|took|had taken|will have taken} a math test.
`);
const FE3=L(`
sv|pl:muffins|The blueberry muffins at the corner café {are*|is|was|has been} baked fresh every morning.
tense|the sentence describes a completed past event in 1955|In 1955, the city {opened*|opens|will open|is opening} its first public swimming pool.
poss|singular possessive;the nose belongs to one elephant|The {elephant's*|elephants|elephants'|elephant} long trunk can pick up a single peanut.
fin|-|The young goat in the petting zoo {nibbled*|nibbling|to nibble|having nibbled} on a visitor's shoelace.
pron|pl:the scientists|The scientists shared {their*|its|his or her|it's} results at a conference in Chicago.
sv|sg:row|A row of tall sunflowers {lines*|line|are lining|have lined} the edge of the garden.
mod|the travelers|Lost in the busy city, {the travelers asked a police officer for directions*|a police officer was asked for directions by the travelers|directions were asked of a police officer by the travelers|the travelers' map was no help at all}.
tense|the sentence describes a planned future event ("next Friday")|Next Friday, the school band {will march*|marched|has marched|had marched} in the town parade.
sv|pl:mittens|The mittens that Grandma knitted {keep*|keeps|has kept|is keeping} my hands warm all winter.
poss|plural possessive;the jackets belong to several students|The {students'*|student's|students|students's} jackets were hanging on hooks by the door.
pron|sg:the zoo|The zoo recently welcomed a baby giraffe to {its*|their|it's|they're} family of animals.
fin|-|The long freight train {rumbled*|rumbling|to rumble|having rumbled} past the station without stopping.
sv|sg:pile|A pile of leaves {covers*|cover|are covering|have covered} the sidewalk in front of the school.
tense|the sentence describes an action completed before another past action|When Ella got to the bus stop, the bus {had already left*|already leaves|will already leave|has already left}.
sv|pl:peppers|The peppers growing in the garden {are*|is|was|has been} ready to pick.
poss|possessive pronoun;the owner is the bakery|The bakery changed {its*|it's|its'|their} hours for the holidays.
mod|the gardener|Kneeling in the soil, {the gardener planted rows of carrots*|rows of carrots were planted by the gardener|the carrots were planted in rows by the gardener|the gardener's carrots were planted in rows}.
pron|pl:the geese|The geese flew in a V shape as {they*|it|he or she|one} headed south.
sv|sg:pack|A pack of wolves {lives*|live|are living|have lived} in the forest north of the village.
tense|the sentence describes an ongoing present condition|These days, Mia {enjoys*|enjoyed|had enjoyed|will have enjoyed} painting more than any other hobby.
fin|-|The brave firefighter {rescued*|rescuing|to rescue|having rescued} a kitten from the tall tree.
poss|singular possessive;the shell belongs to one turtle|The {turtle's*|turtles|turtles'|turtle} shell protects it from predators.
sv|pl:clocks|The clocks in the school hallway {show*|shows|has shown|is showing} slightly different times.
pron|sg:the hotel|The hotel is known for {its*|their|it's|they're} beautiful garden.
tense|the sentence describes a completed past action ("last summer")|Last summer, Aiden {learned*|learns|will learn|is learning} how to sail a small boat.
sv|sg:cup|The cup of hot cocoa on the table {is*|are|were|have been} too hot to drink.
mod|the baby bird|Chirping loudly, {the baby bird waited for its mother to return*|its mother returned to the nest|the nest was where the baby bird waited|the mother's return was awaited by the baby bird}.
poss|plural noun (not possessive);the sentence simply refers to more than one box|The movers carried twelve {boxes*|box's|boxes'|boxs} into the new apartment.
fin|-|The students' bright paintings {decorate*|decorating|to decorate|having decorated} the walls of the cafeteria.
sv|pl:berries|The berries on that bush {are*|is|was|has been} not safe to eat.
tense|the sentence describes an action that began in the past and continues now ("for three years")|For three years, Lucas {has volunteered*|volunteered|will be volunteering|volunteers} at the animal shelter.
pron|pl:the dancers|The dancers bowed as the audience applauded {their*|its|his or her|it's} performance.
sv|sg:set|The set of markers on the desk {belongs*|belong|are belonging|have belonged} to the art teacher.
poss|singular possessive;the nest belongs to one eagle|The {eagle's*|eagles|eagles'|eagle} nest sits at the top of a tall pine.
fin|-|The gentle rain {watered*|watering|to water|having watered} the garden all night.
tense|the sentence describes an action in progress at a past moment|While Anya was doing her homework, her little brother {was building*|builds|will be building|is building} a tower of blocks.
sv|pl:toys|The toys in the playroom {were*|was|is|has been} put away before dinner.
mod|the students|Inspired by the guest speaker, {the students started a recycling club*|a recycling club was started by the students|a recycling club started at the school|the students' recycling club was started}.
pron|sg:the town|The town held {its*|their|it's|they're} annual pumpkin festival last weekend.
sv|sg:barrel|A barrel of apples {sits*|sit|are sitting|have sat} outside the farm stand.
tense|the sentence describes a future event ("this weekend")|This weekend, the family {will visit*|visited|has visited|had visited} the aquarium.
poss|possessive pronoun;the owner is the nation|The nation celebrated {its*|it's|its'|their} independence with fireworks.
fin|-|The little boy at the beach {collected*|collecting|to collect|having collected} shells in a bucket.
sv|pl:cats|The cats in the shelter {sleep*|sleeps|has slept|is sleeping} most of the day.
pron|pl:the brothers|The brothers shared {their*|its|his or her|it's} snacks with their friends.
tense|the sentence describes a completed past action ("in the morning")|In the morning, the baker {mixed*|mixes|will mix|is mixing} the dough for the day's bread.
sv|sg:can|A can of green beans {has*|have|are having|were having} a dent on its side.
mod|the students|Working together, {the students finished the puzzle in an hour*|the puzzle was finished by the students in an hour|an hour was all the puzzle took|the students' puzzle was finished in an hour}.
poss|singular possessive;the collar belongs to one dog|The {dog's*|dogs|dogs'|dog} collar has a small silver bell.
fin|-|The kind librarian {helped*|helping|to help|having helped} Jamal find a book about volcanoes.
sv|pl:oranges|The oranges from Florida {taste*|tastes|has tasted|is tasting} especially sweet this year.
pron|sg:the club|The garden club planted tulips in {its*|their|it's|they're} community plot.
tense|the sentence describes a completed past event in 1776|In 1776, the colonies {declared*|declare|will declare|are declaring} their independence.
sv|sg:jar|The jar of pickles in the refrigerator {is*|are|were|have been} almost empty.
poss|plural possessive;the backpacks belong to several children|The {children's*|childrens'|childrens|childs'} backpacks were lined up by the door.
fin|-|The big brown bear {caught*|catching|to catch|having caught} a fish in the rushing river.
sv|pl:seeds|The seeds that we planted in April {have*|has|is having|was having} already sprouted.
mod|the hikers|Reaching the top of the mountain, {the hikers admired the view*|the view was admired by the hikers|the view stretched for miles|the hikers' view was amazing}.
tense|the sentence describes an action completed before another past action|By the time the storm arrived, the farmers {had harvested*|harvest|will harvest|have harvested} most of their crops.
pron|pl:the twins|The twins celebrated {their*|its|his or her|it's} birthday with a picnic.
sv|sg:drawer|The drawer full of socks {is*|are|were|have been} hard to close.
poss|singular possessive;the office belongs to one principal|The {principal's*|principals|principals'|principal} office is next to the library.
fin|-|The warm sun {melted*|melting|to melt|having melted} the snow on the roof.
sv|pl:tickets|The tickets for the concert {are*|is|was|has been} on sale now.
tense|the sentence describes a habitual present action ("every summer")|Every summer, our town {hosts*|hosted|had hosted|will have hosted} a kite festival at the beach.
pron|sg:the company|The toy company is recalling one of {its*|their|it's|they're} products.
sv|sg:class|The class of thirty students {is*|are|were|have been} going on a field trip tomorrow.
mod|the squirrel|Holding an acorn in its mouth, {the squirrel climbed the tree*|the tree was climbed by the squirrel|up the tree went the acorn|the squirrel's tree was tall}.
poss|possessive pronoun;the owner is the family|The Nguyens opened {their*|there|they're|they'd} new restaurant on Elm Street.
fin|-|The tiny ant {carried*|carrying|to carry|having carried} a crumb many times its size.
sv|pl:buses|The buses that go downtown {run*|runs|has run|is running} every fifteen minutes.
tense|the sentence describes a completed past action ("yesterday afternoon")|Yesterday afternoon, the wind {knocked*|knocks|will knock|is knocking} over our trash cans.
pron|pl:the swimmers|The swimmers dried off with {their*|its|his or her|it's} towels after practice.
sv|sg:jar|A jar of honey {sits*|sit|are sitting|have sat} on the kitchen shelf.
poss|plural noun (not possessive);the sentence simply refers to more than one city|The band played concerts in five different {cities*|city's|cities'|citys} last month.
fin|-|The clever raccoon {opened*|opening|to open|having opened} the lid of the garbage can.
sv|pl:pillows|The pillows on the couch {are*|is|was|has been} soft and fluffy.
tense|the sentence describes a future event ("next spring")|Next spring, the city {will build*|built|has built|had been building} a new skate park.
pron|sg:the airline|The airline added more flights to {its*|their|it's|they're} schedule for the holidays.
mod|the chef|Tasting the soup, {the chef decided it needed more salt*|more salt was needed in the soup|the soup needed more salt|salt was added to the soup by the chef}.
sv|sg:bowl|The bowl of fruit on the counter {looks*|look|are looking|have looked} delicious.
`);
const FE4=L(`
sv|pl:paintings|The paintings in the school's front hallway {were*|was|is|has been} made by first graders.
tense|the sentence describes a completed past event in 1998|In 1998, the town {built*|builds|will build|is building} a bridge across the river.
poss|singular possessive;the feathers belong to one peacock|The {peacock's*|peacocks|peacocks'|peacock} colorful feathers spread out like a fan.
fin|-|The bright red fire truck {raced*|racing|to race|having raced} down the street with its siren blaring.
pron|pl:the students|The students thanked {their*|its|his or her|it's} teacher for the fun field trip.
sv|sg:bundle|A bundle of sticks {lies*|lie|are lying|have lain} next to the campfire.
mod|the volunteers|Wearing gloves and carrying bags, {the volunteers picked up trash along the river*|trash was picked up along the river by the volunteers|the river was cleaned by the volunteers|the volunteers' bags were filled with trash}.
tense|the sentence describes an ongoing present condition|Nowadays, most people {carry*|carried|had carried|will have carried} phones with them everywhere.
sv|pl:stairs|The stairs leading to the attic {creak*|creaks|has creaked|is creaking} when anyone steps on them.
poss|plural possessive;the voices belong to several singers|The {singers'*|singer's|singers|singers's} voices filled the concert hall.
pron|sg:the bakery|The bakery decorates {its*|their|it's|they're} windows with paper snowflakes every winter.
fin|-|The old farmer down the road {raises*|raising|to raise|having raised} chickens and goats.
sv|sg:flock|The flock of sheep {follows*|follow|are following|have followed} the shepherd up the hill.
tense|the sentence describes an action completed before another past action|Before the movie started, Aisha {had bought*|buys|will buy|has bought} a large bag of popcorn.
sv|pl:cousins|My cousins from Arizona {visit*|visits|has visited|is visiting} us every summer.
poss|possessive pronoun;the owner is the college|The college is proud of {its*|it's|its'|their} new science center.
mod|the runners|Cheered on by the crowd, {the runners sprinted toward the finish line*|the finish line was reached by the runners|the crowd watched the runners sprint|the runners' sprint toward the finish line began}.
pron|pl:the owls|The owls hunt at night, when {they*|it|he or she|one} can catch mice easily.
sv|sg:carton|The carton of milk in the fridge {is*|are|were|have been} past its expiration date.
tense|the sentence describes a completed past action ("last Tuesday")|Last Tuesday, Mr. Diaz {taught*|teaches|will teach|is teaching} the class how to make a volcano model.
fin|-|The playful dolphins {jumped*|jumping|to jump|having jumped} out of the water near the boat.
poss|singular possessive;the guitar belongs to one musician|The {musician's*|musicians|musicians'|musician} guitar had a broken string.
sv|pl:bees|The bees in the hive {work*|works|has worked|is working} together to make honey.
pron|sg:the museum|The museum opened {its*|their|it's|they're} doors to the public for free on Sunday.
tense|the sentence describes a completed past action ("an hour ago")|An hour ago, the snow {stopped*|stops|will stop|is stopping} falling.
sv|sg:tray|The tray of sandwiches {is*|are|were|have been} ready for the picnic.
mod|Paolo|Excited to see his grandparents, {Paolo ran to the door*|the door was opened quickly by Paolo|his grandparents were greeted at the door|the door flew open for Paolo}.
poss|plural noun (not possessive);the sentence simply refers to more than one country|Students from twelve {countries*|country's|countries'|countrys} attended the summer camp.
fin|-|The gentle breeze {carried*|carrying|to carry|having carried} the smell of flowers through the open window.
sv|pl:rooms|The rooms in the old hotel {have*|has|is having|was having} high ceilings and large windows.
tense|the sentence describes an action that began in the past and continues now ("since January")|Since January, the store {has offered*|offered|will be offering|offers} free delivery.
pron|pl:the birds|The birds in the park wait for someone to toss {them*|it|him or her|its} some breadcrumbs.
sv|sg:line|A long line of people {stretches*|stretch|are stretching|have stretched} around the block.
poss|singular possessive;the room belongs to one sister|My {sister's*|sisters|sisters'|sister} room is painted light blue.
fin|-|The clever crow {dropped*|dropping|to drop|having dropped} a nut onto the road to crack it open.
tense|the sentence describes an action in progress at a past moment|When the bell rang, the students {were finishing*|finish|will be finishing|are finishing} their art projects.
sv|pl:baskets|The baskets at the farmers' market {are*|is|was|has been} filled with fresh strawberries.
mod|the swimmer|Diving into the pool, {the swimmer made a big splash*|a big splash was made by the swimmer|the pool splashed water everywhere|the swimmer's splash was big}.
pron|sg:the country|The country is famous for {its*|their|it's|they're} beautiful beaches.
sv|sg:box|The box of old toys in the basement {belongs*|belong|are belonging|have belonged} to my dad.
tense|the sentence describes a future event ("next year")|Next year, my sister {will start*|started|has started|had started} high school.
poss|possessive pronoun;the owner is the store|The store moved {its*|it's|its'|their} entrance to the side of the building.
fin|-|The big yellow school bus {stopped*|stopping|to stop|having stopped} in front of Ella's house.
sv|pl:frogs|The frogs in the pond {croak*|croaks|has croaked|is croaking} loudly every night.
pron|pl:the players|The players high-fived {their*|its|his or her|it's} coach after the game.
tense|the sentence describes a completed past action ("on Monday")|On Monday, Ana {returned*|returns|will return|is returning} her library books.
sv|sg:pot|The pot of soup on the stove {smells*|smell|are smelling|have smelled} wonderful.
mod|the artist|Using only a pencil, {the artist drew a detailed picture of the city*|a detailed picture of the city was drawn|the city was drawn in great detail|the artist's picture of the city was very detailed}.
poss|singular possessive;the curtain belongs to one theater|The {theater's*|theaters|theaters'|theater} red curtain slowly opened.
fin|-|The large crowd {cheered*|cheering|to cheer|having cheered} when the team scored.
sv|pl:cards|The cards that Mia made for her friends {were*|was|is|has been} covered in glitter.
tense|the sentence describes a habitual present action ("every night")|Every night, my father {reads*|read|had read|will have read} a chapter of a book to my little brother.
pron|sg:the city|The city cleans {its*|their|it's|they're} streets every Tuesday morning.
sv|sg:batch|This batch of cookies {tastes*|taste|are tasting|have tasted} better than the last one.
poss|plural possessive;the shoes belong to several dancers|The {dancers'*|dancer's|dancers|dancers's} shoes were lined up backstage.
fin|-|The tired puppy {curled*|curling|to curl|having curled} up in its bed.
sv|pl:roses|The roses in the front yard {smell*|smells|has smelled|is smelling} sweet in June.
tense|the sentence describes a completed past event in 1920|In 1920, the family {opened*|opens|will open|is opening} a small grocery store.
pron|pl:the actors|The actors waited nervously for {their*|its|his or her|it's} turn on stage.
mod|Nadia|Carrying a heavy backpack, {Nadia walked slowly up the hill*|the hill was climbed slowly by Nadia|the backpack was carried up the hill|Nadia's walk up the hill was slow}.
sv|sg:collection|The collection of stamps in the album {is*|are|were|have been} worth a lot of money.
poss|singular possessive;the fur belongs to one fox|The {fox's*|foxes|foxes'|fox} red fur stood out against the snow.
fin|-|The young chef {cooked*|cooking|to cook|having cooked} a delicious meal for her family.
sv|pl:cars|The cars on the highway {move*|moves|has moved|is moving} slowly during rush hour.
tense|the sentence describes an action completed before another past action|By the time the guests arrived, the cake {had cooled*|cools|will cool|has cooled} completely.
pron|sg:the team|The robotics team presented {its*|their|it's|they're} robot at the science fair.
sv|sg:herd|The herd of elephants {walks*|walk|are walking|have walked} to the river every evening.
poss|possessive pronoun;the owner is the bird|The bird cleaned {its*|it's|its'|their} feathers with its beak.
fin|-|The small plane {landed*|landing|to land|having landed} safely on the short runway.
sv|pl:apples|The apples from the orchard {are*|is|was|has been} sold at the market every fall.
tense|the sentence describes a completed past action ("last weekend")|Last weekend, the students {cleaned*|clean|will clean|are cleaning} the beach near their school.
pron|pl:the kittens|The kittens played with {their*|its|his or her|it's} toy mouse.
mod|the students|Sitting in a circle, {the students listened to the story*|the story was told to the students|a story was read aloud|the students' story was exciting}.
sv|sg:pile|The pile of books on my desk {is*|are|were|have been} getting taller every day.
poss|plural noun (not possessive);the sentence simply refers to more than one family|Several {families*|family's|families'|familys} moved into the new apartment building.
fin|-|The cold wind {blew*|blowing|to blow|having blown} the leaves across the yard.
sv|pl:teachers|The teachers at our school {eat*|eats|has eaten|is eating} lunch in the staff room.
tense|the sentence describes a future event ("tonight")|Tonight, the moon {will appear*|appeared|has appeared|had appeared} larger than usual.
`);
const FM=L(`
sv|pl:fossils|The fossils uncovered by the team of paleontologists working in the Gobi Desert {suggest*|suggests|has suggested|is suggesting} that the region was once covered by shallow lakes.
pron|sg:the orchestra|After years of performing in borrowed halls, the city's orchestra finally has a permanent home of {its*|their|it's|they're} own.
tense|the sentence describes an action completed in the past (in 2016)|In 2016, marine biologist Amara Obi {published*|publishes|will publish|is publishing} a study showing that some fish can recognize individual human faces.
poss|plural possessive;the notebooks belong to several researchers|The {researchers'*|researcher's|researchers|researchers's} notebooks contain detailed sketches of the plants they observed.
fin|-|The glass vases produced in the small workshop on the island of Murano, known for centuries for its skilled artisans, {were*|being|having been|to be} prized by collectors across Europe.
mod|the architect|Inspired by the curving shapes of seashells, {the architect designed a museum with spiraling walls*|a museum with spiraling walls was designed by the architect|the museum's walls spiral like a shell|the design of the museum features spiraling walls}.
sv|sg:collection|The collection of more than two thousand letters written by the poet to her friends and family {reveals*|reveal|have revealed|are revealing} a playful side of her personality.
pron|pl:honeybees|Honeybees communicate the location of food sources to other members of {their*|its|it's|his or her} colony through a series of movements.
tense|the sentence describes an action that began in the past and continues now ("since 2005")|Since 2005, the nonprofit organization {has planted*|planted|will be planting|plants} more than a million trees in deforested areas.
sv|pl:samples|The samples of soil collected from the riverbank by the students {contain*|contains|has contained|is containing} high levels of nitrogen.
poss|singular possessive;the novel belongs to one author|The {author's*|authors|authors'|author} latest novel is set in a small fishing village in Norway.
fin|-|Lena Petrova, a chemist who studies how plants defend themselves against insects, {discovered*|discovering|to discover|having discovered} a compound that repels aphids.
sv|sg:number|The number of students enrolled in the district's summer reading program {has*|have|are|were} increased every year since 2015.
mod|the researchers|After analyzing hundreds of hours of recordings, {the researchers identified twelve distinct whale calls*|twelve distinct whale calls were identified|the recordings revealed twelve distinct whale calls|the researchers' analysis identified twelve whale calls}.
pron|sg:the company|The software company announced that {it*|they|them|those} would release an updated version of its app next month.
tense|the sentence describes an action completed before another past action|By the time the museum opened in 1902, its founders {had collected*|collect|will collect|have collected} more than five thousand artifacts.
sv|pl:murals|The murals that decorate the walls of the old train station {depict*|depicts|has depicted|is depicting} scenes from the city's history.
poss|possessive pronoun;the owner is the government|The government announced changes to {its*|it's|its'|their} policies on water use.
fin|-|The rare orchid, which blooms for only a few days each year, {attracts*|attracting|to attract|having attracted} botanists from around the world.
sv|sg:each|Each of the paintings in the artist's new series {features*|feature|are featuring|have featured} a different view of the same mountain.
pron|pl:sea turtles|Sea turtles return to the beaches where {they*|it|he or she|one} hatched to lay their own eggs.
tense|the sentence describes a habitual present action|The river {floods*|flooded|had flooded|will have flooded} its banks nearly every spring, when snow in the mountains begins to melt.
mod|the students|Using data from local weather stations, {the students created a map of rainfall across the state*|a map of rainfall across the state was created|rainfall across the state was mapped by the students|the students' map showed the amount of rainfall across the state}.
sv|pl:findings|The findings of the study, which was conducted over ten years, {show*|shows|has shown|is showing} that regular exercise improves memory.
poss|plural possessive;the recipes belong to several chefs|The cookbook collects the {chefs'*|chef's|chefs|chefs's} favorite recipes from restaurants across the country.
fin|-|The ancient walls surrounding the city, built more than two thousand years ago, {still stand*|still standing|to still stand|having still stood} in many places.
sv|sg:flock|A flock of hundreds of starlings {moves*|move|are moving|have moved} through the sky in swirling patterns at dusk.
pron|sg:the museum|The natural history museum displays some of {its*|their|it's|they're} oldest fossils in a new gallery.
tense|the sentence describes an action in progress at a past moment|When the earthquake struck, the engineers {were testing*|test|will be testing|are testing} a new design for earthquake-resistant buildings.
sv|pl:cities|Cities along the coast of the Pacific Northwest {receive*|receives|has received|is receiving} more rain than almost anywhere else in the country.
mod|the chef|Known for her creative use of local ingredients, {the chef opened a second restaurant last year*|a second restaurant was opened by the chef last year|last year saw the opening of the chef's second restaurant|the chef's second restaurant opened last year}.
poss|singular possessive;the observations belong to one astronomer|The {astronomer's*|astronomers|astronomers'|astronomer} observations confirmed the existence of a new planet.
fin|-|The documentary about the lives of deep-sea fishermen {won*|winning|to win|having won} several awards at international film festivals.
sv|sg:series|The series of lectures on ancient Egyptian art {is*|are|were|have been} open to the public.
pron|pl:the architects|The architects presented {their*|its|his or her|it's} designs for the new library to the city council.
tense|the sentence describes a future event ("by next year")|By next year, the city {will have completed*|completed|has completed|had been completing} construction of the new light-rail line.
sv|pl:roots|The roots of the giant sequoia, which can stretch more than a hundred feet from the trunk, {help*|helps|has helped|is helping} the tree stay upright.
poss|plural noun (not possessive);the sentence simply refers to more than one species|Scientists have identified more than forty {species*|specie's|species'|specieses} of frogs in the park.
fin|-|The volunteers, many of whom had never built a house before, {finished*|finishing|to finish|having finished} the project in just six weeks.
sv|sg:team|The team of scientists studying the volcano {has*|have|are|were} installed sensors around its crater.
mod|the painting|Hanging in a dimly lit corner of the gallery, {the painting was easy for visitors to overlook*|visitors could easily overlook the painting|it was easy for visitors to overlook the painting|visitors often walked past the painting without noticing it}.
pron|sg:the bird|The Arctic tern migrates farther than any other bird, and {its*|their|it's|they're} journey can cover more than fifty thousand miles a year.
tense|the sentence describes an action completed in the past (in 1928)|In 1928, scientist Alexander Fleming {noticed*|notices|will notice|is noticing} that mold had killed bacteria growing in a dish.
sv|pl:pages|The pages of the medieval manuscript, decorated with gold and bright inks, {remain*|remains|has remained|is remaining} remarkably well preserved.
poss|possessive pronoun;the owner is the forest|The forest and {its*|it's|its'|their} many streams provide habitat for hundreds of species.
fin|-|The engineer who designed the bridge, a woman named Ruth Calloway, {oversaw*|overseeing|to oversee|having overseen} much of its construction.
sv|sg:list|The list of ingredients in the traditional recipe {includes*|include|are including|have included} saffron, garlic, and fresh tomatoes.
pron|pl:the students|When the students finished {their*|its|his or her|it's} experiment, they recorded the results in a lab notebook.
tense|the sentence describes an action that began in the past and continues now ("for decades")|For decades, the small bookstore {has served*|served|will serve|serves} as a gathering place for local writers.
sv|pl:dunes|The sand dunes in the national park {shift*|shifts|has shifted|is shifting} slightly each year as the wind blows across them.
`);
const FM2=L(`
sv|sg:variety|The wide variety of birds that visit the wetland each spring {attracts*|attract|are attracting|have attracted} birdwatchers from across the region.
pron|sg:the university|The university announced that {it*|they|them|those} would offer free tuition to students from low-income families.
tense|the sentence describes an action completed in the past (in the 1850s)|In the 1850s, the town's residents {relied*|rely|will rely|are relying} on a single well for all of their drinking water.
poss|singular possessive;the discovery belongs to one geologist|The {geologist's*|geologists|geologists'|geologist} discovery of ancient ripple marks in the rock suggested that the area was once a beach.
fin|-|The small fishing boats that line the harbor each morning, their decks piled high with nets, {return*|returning|to return|having returned} to shore by early afternoon.
mod|the poet|Writing in both Spanish and English, {the poet explores what it means to belong to two cultures*|what it means to belong to two cultures is explored|two cultures are explored in the poet's work|the poet's work explores what it means to belong to two cultures}.
sv|pl:artifacts|The artifacts recovered from the shipwreck, including coins and pottery, {provide*|provides|has provided|is providing} clues about trade in the region.
pron|pl:the researchers|The researchers published {their*|its|his or her|it's} findings in a journal devoted to marine biology.
tense|the sentence describes an action completed before another past action|By the time the storm reached the coast, most residents {had evacuated*|evacuate|will evacuate|have evacuated} to higher ground.
sv|sg:group|A group of volunteers from several local high schools {organizes*|organize|are organizing|have organized} a food drive every winter.
poss|plural possessive;the contributions belong to many women|The exhibit highlights {women's*|womens'|womens|woman's} contributions to early aviation.
fin|-|The novel, which follows three generations of a family living in Seoul, {explores*|exploring|to explore|having explored} how the city changed over the twentieth century.
sv|pl:effects|The effects of the new policy on small businesses {remain*|remains|has remained|is remaining} unclear.
pron|sg:the plant|The pitcher plant traps insects in {its*|their|it's|they're} tube-shaped leaves.
tense|the sentence describes a habitual present action|Each year, the festival {attracts*|attracted|had attracted|will have attracted} thousands of visitors to the small mountain town.
mod|the hikers|Caught in a sudden storm, {the hikers took shelter in a cave*|a cave provided shelter for the hikers|shelter was found by the hikers in a cave|the hikers' shelter was a nearby cave}.
sv|sg:history|The history of the town's textile mills {is*|are|were|have been} documented in a new exhibit at the local museum.
poss|possessive pronoun;the owner is the species|Each species has adapted to {its*|it's|its'|their} environment in unique ways.
fin|-|The team of students from Lincoln High School, after months of testing and revision, {built*|building|to build|having built} a solar-powered car that won the state competition.
sv|pl:members|The members of the city council {vote*|votes|has voted|is voting} on the new budget next week.
pron|pl:elephants|Elephants use {their*|its|his or her|it's} trunks to greet one another, gather food, and spray water.
tense|the sentence describes an action that began in the past and continues now ("since its founding")|Since its founding in 1891, the library {has lent*|lent|will lend|lends} millions of books to residents.
sv|sg:pair|The pair of ancient sandals found in the cave {is*|are|were|have been} thought to be more than nine thousand years old.
poss|singular possessive;the wings belong to one moth|The {moth's*|moths|moths'|moth} wings have patterns that resemble the eyes of an owl.
fin|-|The mural painted on the side of the community center by local artists {celebrates*|celebrating|to celebrate|having celebrated} the neighborhood's diverse history.
mod|the scientist|Fascinated by the glowing mushrooms, {the scientist spent months studying how they produce light*|months were spent studying how the mushrooms produce light|the mushrooms' light was studied for months|the scientist's study of the mushrooms lasted months}.
sv|pl:programs|The after-school programs offered by the community center {include*|includes|has included|is including} tutoring, art classes, and soccer.
pron|sg:the city|The city has expanded {its*|their|it's|they're} network of bike lanes over the past decade.
tense|the sentence describes a future event|Next year, the museum {will display*|displayed|has displayed|had displayed} a collection of rare maps from the sixteenth century.
sv|sg:amount|The amount of plastic found in the world's oceans {continues*|continue|are continuing|have continued} to grow each year.
poss|plural noun (not possessive);the sentence simply refers to more than one volcano|The island chain was formed by a series of underwater {volcanoes*|volcano's|volcanoes'|volcanos'}.
fin|-|The composer, who grew up listening to both jazz and classical music, {blends*|blending|to blend|having blended} the two styles in her work.
sv|pl:trees|The trees that line the avenue, some of which were planted a century ago, {provide*|provides|has provided|is providing} shade for pedestrians.
pron|pl:the fans|The fans waved {their*|its|his or her|it's} flags as the team took the field.
tense|the sentence describes a completed event that happened during another past action|While the researchers were studying the glacier, a large chunk of ice {broke*|breaks|will break|is breaking} away from its edge.
mod|the volunteers|Armed with shovels and seedlings, {the volunteers planted five hundred trees in a single day*|five hundred trees were planted in a single day|a single day was enough to plant five hundred trees|the volunteers' planting of five hundred trees took a day}.
sv|sg:flock|The flock of flamingos wading in the shallow lake {turns*|turn|are turning|have turned} the water pink from a distance.
poss|singular possessive;the paintings belong to one artist|The gallery is displaying the {artist's*|artists|artists'|artist} earliest paintings for the first time.
fin|-|The small village at the base of the mountain, home to fewer than three hundred people, {hosts*|hosting|to host|having hosted} a music festival every summer.
sv|pl:stories|The stories in the new collection {take*|takes|has taken|is taking} place in small towns across the American Midwest.
pron|sg:the committee|The committee will announce {its*|their|it's|they're} decision on Friday.
tense|the sentence describes an action completed in the past (last year)|Last year, the researchers {tracked*|track|will track|are tracking} the migration of monarch butterflies from Canada to Mexico.
sv|sg:each|Each of the students in the program {receives*|receive|are receiving|have received} a laptop to use at home.
pron|sg:the library|The architect designed the new library so that {it*|they|them|those} would stay cool in summer without air conditioning.
fin|-|The stone tools discovered at the site, some of which are more than a million years old, {reveal*|revealing|to reveal|having revealed} how early humans hunted and prepared food.
mod|the travelers|Arriving at the station after midnight, {the travelers found that the last train had already left*|the last train had already left the station|the station was empty and the last train was gone|the travelers' train had already left the station for the night}.
sv|pl:volunteers|The volunteers who run the food bank {sort*|sorts|has sorted|is sorting} thousands of donations every week.
pron|pl:the cities|Many cities are planting trees along {their*|its|his or her|it's} streets to reduce summer temperatures.
tense|the sentence describes an action that began in the past and continues now|Over the past decade, the number of electric cars on the road {has increased*|increased|will increase|increases} dramatically.
sv|sg:number|The number of languages spoken in the city {is*|are|were|have been} estimated to be more than two hundred.
poss|plural possessive;the journals belong to several explorers|Historians have studied the {explorers'*|explorer's|explorers|explorers's} journals to learn about the expedition.
fin|-|The architect's design, which features a glass roof and open courtyards, {fills*|filling|to fill|having filled} the library with natural light.
sv|pl:recipes|The recipes in the old family cookbook {call*|calls|has called|is calling} for ingredients that are hard to find today.
pron|sg:the nation|The nation celebrated {its*|their|it's|they're} two hundredth anniversary with a parade.
mod|the novel|Set in a crowded boarding house in 1920s Chicago, {the novel follows the lives of six tenants*|six tenants' lives are followed in the novel|the lives of six tenants are followed|the author follows the lives of six tenants}.
tense|the sentence describes a completed past action|In 2019, the city {passed*|passes|will pass|is passing} a law banning single-use plastic bags.
sv|sg:pack|The pack of wolves that roams the valley {hunts*|hunt|are hunting|have hunted} mainly at dawn and dusk.
poss|singular possessive;the legacy belongs to one inventor|The {inventor's*|inventors|inventors'|inventor} legacy includes more than one hundred patents.
fin|-|The ancient city of Pompeii, buried by a volcanic eruption in 79 CE, {offers*|offering|to offer|having offered} a detailed picture of daily life in the Roman Empire.
sv|pl:results|The results of the experiment {were*|was|is|has been} consistent with the team's predictions.
pron|pl:penguins|Penguins huddle together to protect {themselves*|itself|himself or herself|oneself} from the freezing Antarctic wind.
`);
const FM3=L(`
sv|pl:tools|The stone tools found at the ancient campsite {suggest*|suggests|has suggested|is suggesting} that people lived there more than ten thousand years ago.
pron|sg:the organization|The organization uses {its*|their|it's|they're} funding to build schools in rural areas.
tense|the sentence describes an action completed in the past (in 1865)|In 1865, the first transcontinental telegraph line {connected*|connects|will connect|is connecting} the eastern and western United States.
poss|singular possessive;the experiments belong to one chemist|The {chemist's*|chemists|chemists'|chemist} experiments led to the development of a stronger kind of glass.
fin|-|The young violinist, who had practiced for hours every day since she was five, {performed*|performing|to perform|having performed} with a professional orchestra at age twelve.
mod|the ecologist|Concerned about the decline of local frogs, {the ecologist began monitoring the ponds every night*|the ponds were monitored every night|every night the ponds were checked for frogs|the ecologist's monitoring of the ponds began every night}.
sv|sg:set|The set of instructions included with the kit {explains*|explain|are explaining|have explained} how to build the model step by step.
pron|pl:the dolphins|The dolphins used {their*|its|his or her|it's} sonar to locate fish hiding in the sand.
tense|the sentence describes an action completed before another past action|Before the bridge was built, travelers {had crossed*|cross|will cross|have crossed} the river by ferry for more than a century.
sv|pl:people|The people who live in the mountain village {speak*|speaks|has spoken|is speaking} a language found nowhere else.
poss|plural noun (not possessive);the sentence simply refers to more than one library|The city's public {libraries*|library's|libraries'|librarys} offer free internet access.
fin|-|The museum's newest exhibit, a collection of kimonos from the nineteenth century, {draws*|drawing|to draw|having drawn} large crowds every weekend.
sv|sg:pile|The pile of rocks at the edge of the field {marks*|mark|are marking|have marked} the boundary between two farms.
pron|sg:the river|The Nile is famous for {its*|their|it's|they're} annual floods, which once enriched the soil of Egypt.
tense|the sentence describes a habitual present action|Monarch butterflies {travel*|traveled|had traveled|will have traveled} thousands of miles each year to spend the winter in Mexico.
mod|the students|Curious about the ancient ruins, {the students asked the guide dozens of questions*|dozens of questions were asked of the guide|the guide was asked dozens of questions|the students' questions for the guide numbered in the dozens}.
sv|pl:reports|The reports written by the ship's captain {describe*|describes|has described|is describing} violent storms and strange sea creatures.
poss|possessive pronoun;the owner is the team|The research team shared {its*|it's|its'|their's} data with other scientists.
fin|-|A small family-owned bakery that has operated on the same corner for fifty years {sells*|selling|to sell|having sold} bread made from a recipe brought over from Poland.
sv|sg:collection|A collection of photographs taken by the artist during her travels {hangs*|hang|are hanging|have hung} in the museum's east wing.
pron|pl:the volunteers|The volunteers cleaned up the park and then shared {their*|its|his or her|it's} lunch on the grass.
tense|the sentence describes an action that began in the past and continues now|Since 1970, the population of the island {has doubled*|doubled|will double|doubles}.
sv|pl:waves|The waves that crash against the cliffs {have*|has|is having|was having} carved deep caves into the rock.
poss|singular possessive;the discovery belongs to one student|The {student's*|students|students'|student} discovery of a rare beetle in the school garden surprised her teachers.
fin|-|The documentary, filmed over the course of three years in the Amazon rain forest, {follows*|following|to follow|having followed} a family of jaguars.
mod|the pilot|Flying through a thick cloud, {the pilot relied on her instruments to navigate*|the instruments were relied on to navigate|the plane navigated using its instruments|the pilot's instruments helped her navigate through the cloud}.
sv|sg:herd|The herd of bison grazing in the valley {is*|are|were|have been} one of the largest in the state.
pron|sg:the plant|The sundew plant catches insects with the sticky hairs on {its*|their|it's|they're} leaves.
tense|the sentence describes a future event|Next spring, the scientists {will return*|returned|have returned|had returned} to the island to count the seabird nests.
sv|pl:rivers|The rivers that flow into the bay {carry*|carries|has carried|is carrying} sediment from farms far upstream.
poss|plural possessive;the homes belong to several families|Floodwaters damaged the {families'*|family's|families|families's} homes along the river.
fin|-|The small robot designed by the engineering students {climbs*|climbing|to climb|having climbed} stairs and opens doors on its own.
sv|sg:jar|The jar of ancient seeds discovered in the tomb {was*|were|are|have been} sent to a laboratory for testing.
pron|pl:the painters|The painters mixed {their*|its|his or her|it's} own pigments from minerals and plants.
tense|the sentence describes an action completed in the past (in 1990)|In 1990, the space telescope {began*|begins|will begin|is beginning} sending images of distant galaxies back to Earth.
mod|the chef|Tasting the sauce one last time, {the chef added a pinch of salt*|a pinch of salt was added to the sauce|the sauce got a pinch of salt|the chef's sauce needed a pinch of salt}.
sv|pl:murals|The colorful murals painted on the walls of the market {attract*|attracts|has attracted|is attracting} tourists from around the world.
poss|singular possessive;the album belongs to one band|The {band's*|bands|bands'|band} first album was recorded in a garage.
fin|-|The glacier, which once covered much of the valley, {now ends*|now ending|to now end|having now ended} several miles up the mountain.
sv|sg:number|The number of visitors to the national park {reaches*|reach|are reaching|have reached} its peak in July.
pron|sg:the college|The college announced that {it*|they|them|those} would build a new dormitory.
tense|the sentence describes an action completed before another past action|When the rescuers arrived, the hikers {had been waiting*|wait|will wait|have been waiting} for nearly six hours.
sv|pl:ideas|The ideas presented in the book {have*|has|is having|was having} influenced many young entrepreneurs.
poss|possessive pronoun;the owner is the tree|The baobab tree stores water in {its*|it's|its'|their} massive trunk.
fin|-|The town's annual festival, which began more than a century ago as a small harvest celebration, {now attracts*|now attracting|to now attract|having now attracted} visitors from across the state.
mod|the inventor|Frustrated by slow computers, {the inventor designed a faster processor*|a faster processor was designed|slow computers led to a faster processor|the inventor's new processor was faster}.
sv|sg:flock|A flock of migrating geese {stops*|stop|are stopping|have stopped} at the lake each October.
pron|pl:the students|The students practiced {their*|its|his or her|it's} presentations in front of their classmates.
tense|the sentence describes a habitual present action|The library {hosts*|hosted|had hosted|will have hosted} a story hour for young children every Saturday morning.
sv|pl:studies|Recent studies of the ancient forest {show*|shows|has shown|is showing} that its trees are older than previously thought.
poss|plural noun (not possessive);the sentence simply refers to more than one wolf|Several {wolves*|wolf's|wolves'|wolfs} were spotted near the edge of the park.
fin|-|The chef, who trained in Paris and Tokyo, {combines*|combining|to combine|having combined} French and Japanese techniques in her dishes.
sv|sg:pair|A pair of hawks {nests*|nest|are nesting|have nested} on the ledge of the tall office building.
`);
const FH=L(`
sv|pl:the recordings|Among the most valuable items in the archive {are*|is|was|has been} the recordings of folk songs that ethnomusicologist Rosa Villanueva made in the 1950s.
pron|sg:the species|Although the axolotl is critically endangered in the wild, the species is widely kept in laboratories, where researchers study {its*|their|they're|it's} remarkable ability to regrow lost limbs.
tense|the sentence describes an action completed before another past event (the 1912 publication)|By the time her first collection of poems appeared in 1912, the writer {had already published*|already publishes|will already publish|has already published} dozens of essays in literary magazines.
poss|plural possessive;the testimonies belong to many workers|Drawing on dozens of {workers'*|worker's|workers|workers's} testimonies, the historian reconstructs daily life inside the textile mills.
fin|-|The mosaics uncovered beneath the villa's floor, which depict scenes of hunting and fishing in extraordinary detail, {suggest*|suggesting|to suggest|having suggested} that the home belonged to a wealthy family.
mod|Dr. Lena Osei|A specialist in the chemistry of ancient pigments, {Dr. Lena Osei determined that the painting's blue came from a rare mineral*|the painting's blue was traced by Dr. Lena Osei to a rare mineral|the rare mineral in the painting's blue was identified by Dr. Lena Osei|Dr. Lena Osei's analysis determined that the painting's blue came from a rare mineral}.
sv|sg:the study|The study of how bacteria in the human gut influence mood and behavior, a field that barely existed two decades ago, {has*|have|are|were} grown rapidly in recent years.
pron|pl:the artisans|The artisans of the ancient city decorated {their*|its|it's|his or her} pottery with intricate geometric patterns.
tense|the sentence describes an ongoing present condition|Today, the tiny island nation {generates*|generated|had generated|will have generated} nearly all of its electricity from solar and wind power.
sv|sg:a network|A network of underground tunnels, some dating back more than two thousand years, {runs*|run|are running|have run} beneath the city's historic center.
poss|singular possessive;the theory belongs to one economist|The {economist's*|economists|economists'|economist} theory challenged the widely held belief that higher wages reduce employment.
fin|-|Historian Kofi Mensah, whose research on West African trade networks has reshaped scholars' understanding of the region, {argues*|arguing|to argue|having argued} that gold played a smaller role than previously assumed.
sv|pl:the sculptures|The sculptures that the artist assembled from driftwood and discarded fishing nets, displayed together for the first time this year, {reflect*|reflects|has reflected|is reflecting} her concern for ocean pollution.
pron|sg:the committee|After reviewing hundreds of applications, the selection committee announced that {it*|they|them|those} had chosen twelve finalists.
tense|the sentence describes an action completed in the past (in 1974)|In 1974, a group of farmers digging a well near the city of Xi'an {uncovered*|uncover|will uncover|are uncovering} the first of thousands of life-size clay soldiers.
sv|sg:each|Each of the essays in the collection, written over a span of forty years, {examines*|examine|are examining|have examined} a different aspect of rural life.
mod|the novelist|Raised in a family of storytellers in rural Georgia, {the novelist often draws on the tales she heard as a child*|the tales the novelist heard as a child often appear in her work|her childhood tales often appear in the novelist's work|the novelist's books often draw on the tales she heard as a child}.
poss|possessive pronoun;the owner is the city|Facing rising sea levels, the city has begun raising {its*|it's|its'|their} streets and building new seawalls.
fin|-|The rover, which landed on Mars in 2021 after a seven-month journey, {has collected*|having collected|to have collected|collecting} dozens of rock samples for eventual return to Earth.
sv|pl:the bones|The bones of the enormous dinosaur, unearthed by a rancher in Montana in 2019, {are*|is|was|has been} now on display at the state museum.
pron|pl:the migrating cranes|As the migrating cranes approached the lake, {they*|it|he or she|one} began calling loudly to one another.
tense|the sentence describes an action that began in the past and continues now ("over the last century")|Over the last century, the glacier {has retreated*|retreated|will be retreating|retreats} more than two miles up the valley.
sv|sg:the collection|The museum's collection of more than ten thousand insects, some of which were gathered by naturalists in the 1800s, {is*|are|were|have been} one of the largest in North America.
poss|plural noun (not possessive);the sentence simply refers to more than one analysis|Several independent {analyses*|analysis's|analyses'|analysises} of the data reached the same conclusion.
fin|-|The poet's final collection, published shortly after her death and dedicated to the students she taught for four decades, {was praised*|being praised|to be praised|having been praised} by critics for its honesty and warmth.
mod|the research team|Working in temperatures well below freezing, {the research team drilled an ice core nearly two miles long*|an ice core nearly two miles long was drilled by the research team|nearly two miles of ice core was drilled by the research team|the research team's drill extracted an ice core nearly two miles long}.
sv|pl:the causes|The causes of the ancient city's sudden decline {remain*|remains|has remained|is remaining} a subject of debate among archaeologists.
pron|sg:the bird|The male bowerbird decorates {its*|their|it's|they're} elaborate display area with brightly colored objects to attract a mate.
tense|the sentence describes an action in progress at a past moment|When the volcano erupted in 1980, a team of geologists {was monitoring*|monitors|will be monitoring|is monitoring} its activity from a nearby ridge.
sv|sg:neither|Neither of the two proposals submitted to the city council {addresses*|address|are addressing|have addressed} the shortage of affordable housing.
poss|singular possessive;the memoir belongs to one diplomat|The {diplomat's*|diplomats|diplomats'|diplomat} memoir offers a rare view of the negotiations that ended the war.
fin|-|The dense fog that rolls in from the Pacific each summer, nourishing the redwood forests along the coast, {provides*|providing|to provide|having provided} up to a third of the trees' water.
sv|pl:the letters|The letters exchanged between the two scientists over three decades {reveal*|reveals|has revealed|is revealing} a deep friendship as well as fierce intellectual rivalry.
pron|pl:the ants|Leafcutter ants do not eat the leaves {they*|it|he or she|one} collect; instead, they use them to grow a fungus that serves as their food.
tense|the sentence describes a future event completed before another future time|By the end of the decade, engineers {will have installed*|installed|would have been installing|had installed} more than a thousand new wind turbines off the coast.
mod|the octopus|Able to change both the color and texture of its skin, {the octopus can blend almost perfectly into its surroundings*|its surroundings can almost perfectly hide the octopus|blending almost perfectly into its surroundings is possible for the octopus|the octopus's skin can blend almost perfectly into its surroundings}.
sv|sg:the amount|The amount of sediment carried by the river each year {has*|have|are|were} decreased sharply since the dams were built.
poss|possessive pronoun;the owner is the committee|The committee released {its*|it's|its'|their's} final report after two years of research.
fin|-|The dancers, moving in perfect unison across the darkened stage, {created*|creating|to create|having created} the illusion of a single enormous creature.
sv|pl:the paintings|Hanging in the museum's main gallery {are*|is|was|has been} three paintings that the artist completed during her final year.
pron|sg:the journal|The scientific journal has updated {its*|their|it's|they're} guidelines to require that authors share their data.
tense|the sentence describes an action completed in the past (in 1851)|In 1851, the journalist {published*|publishes|will publish|is publishing} a series of articles exposing the harsh conditions in the city's factories.
sv|sg:the series|The series of experiments conducted by physicist Aiko Tanaka {demonstrates*|demonstrate|are demonstrating|have demonstrated} that the material can conduct electricity without resistance at relatively high temperatures.
poss|plural possessive;the rights belong to many workers|The labor movement fought for {workers'*|worker's|workers|workers's} rights to safe conditions and fair wages.
fin|-|The ancient manuscript, copied by hand in a monastery more than eight hundred years ago, {contains*|containing|to contain|having contained} the earliest known version of the poem.
mod|the biologist|Having spent years observing the behavior of wild chimpanzees, {the biologist concluded that they use tools more often than scientists had believed*|it was concluded that chimpanzees use tools more often than scientists had believed|the chimpanzees were found to use tools more often than scientists had believed|the biologist's conclusion was that chimpanzees use tools more often than believed}.
sv|pl:the benefits|The benefits of the new irrigation system, according to farmers in the region, {outweigh*|outweighs|has outweighed|is outweighing} its high initial cost.
pron|pl:the researchers|Before publishing {their*|its|it's|his or her} results, the researchers repeated the experiment three times.
tense|the sentence describes an action that began in the past and continues now|Since the 1990s, the city's population {has grown*|grew|will grow|grows} by more than forty percent.
sv|sg:the flock|The flock of sheep that grazes on the hillsides above the village {helps*|help|are helping|have helped} prevent wildfires by keeping the grass short.
poss|singular possessive;the contributions belong to one astronomer|The exhibit celebrates the {astronomer's*|astronomers|astronomers'|astronomer} contributions to our understanding of distant galaxies.
`);
const FH2=L(`
sv|pl:the fragments|The fragments of pottery that archaeologists recovered from the bottom of the ancient well {indicate*|indicates|has indicated|is indicating} that the well was used for more than five centuries.
pron|sg:the company|Although the company began as a small shop selling handmade furniture, {it*|they|them|those} now employs more than two thousand people.
tense|the sentence describes an action completed before another past action|When the explorers finally reached the summit in 1953, other teams {had attempted*|attempt|will attempt|have attempted} the climb at least seven times.
poss|plural possessive;the journals belong to many scientists|The database gives researchers free access to {scientists'*|scientist's|scientists|scientists's} journals from the past two centuries.
fin|-|The vast salt flat in southwestern Bolivia, which becomes a giant mirror when covered by a thin layer of rainwater, {attracts*|attracting|to attract|having attracted} photographers from around the world.
mod|the mathematician|Although largely self-taught, {the mathematician made discoveries that transformed the field of number theory*|discoveries that transformed the field of number theory were made by the mathematician|the field of number theory was transformed by the mathematician's discoveries|the mathematician's discoveries transformed the field of number theory}.
sv|sg:the report|The report released by the panel of economists, along with several supporting studies, {predicts*|predict|are predicting|have predicted} slower growth next year.
pron|pl:the volunteers|Although many of the volunteers had no training in archaeology, {they*|it|he or she|one} quickly learned how to sift soil for small artifacts.
tense|the sentence describes an ongoing present condition|Currently, the museum {houses*|housed|had housed|will have housed} more than forty thousand objects from six continents.
sv|pl:the islands|Scattered across the western Pacific {are*|is|was|has been} more than two thousand islands that make up the nation of Micronesia.
poss|singular possessive;the account belongs to one sailor|The {sailor's*|sailors|sailors'|sailor} account of the shipwreck was published in a London newspaper in 1822.
fin|-|The technique developed by the engineers, which uses sound waves to detect cracks inside concrete, {allows*|allowing|to allow|having allowed} inspectors to assess bridges without damaging them.
sv|sg:the population|The population of sea otters along the central coast of California, once reduced to just a few dozen animals, {has*|have|are|were} recovered to nearly three thousand.
pron|sg:the honeyguide|The greater honeyguide, a bird found in sub-Saharan Africa, leads people to beehives and then feeds on the wax left behind after {it*|they|them|those} has guided them there.
tense|the sentence describes an action completed in the past (in the 1960s)|In the 1960s, primatologist Jane Goodall {observed*|observes|will observe|is observing} chimpanzees using twigs to fish termites out of their mounds.
sv|sg:one of her assistants|Either the director or one of her assistants {reviews*|review|are reviewing|have reviewed} every application before interviews are scheduled.
mod|the ancient road|Stretching for more than three thousand miles across mountains and deserts, {the ancient road connected dozens of cities*|dozens of cities were connected by the ancient road|travelers used the ancient road to reach dozens of cities|the ancient road's route connected dozens of cities}.
poss|possessive pronoun;the owner is the government|The government has promised to reduce {its*|it's|its'|their} reliance on imported fuel.
fin|-|The spiral galaxy visible in the new telescope images, located more than fifty million light-years from Earth, {contains*|containing|to contain|having contained} hundreds of billions of stars.
sv|pl:the stories|The stories that the author's grandmother told her about life in a small village in Sicily {inspired*|inspires|has inspired|was inspiring} her first novel.
pron|pl:the ancient builders|The ancient builders of the pyramid aligned {their*|its|it's|his or her} structure almost perfectly with the four cardinal directions.
tense|the sentence describes an action that began in the past and continues now|Since its discovery in 1930, Pluto {has been*|was|will be|is being} the subject of intense scientific debate.
sv|sg:the quality|The quality of the recordings, made on wax cylinders more than a century ago, {is*|are|were|have been} surprisingly good.
poss|plural noun (not possessive);the sentence simply refers to more than one crisis|The country weathered several economic {crises*|crisis's|crises'|crisises} during the twentieth century.
fin|-|The rare manuscript, purchased by the library at an auction last year for an undisclosed sum, {is*|being|to be|having been} now available to scholars in digital form.
mod|the playwright|Drawing on her experiences as a nurse, {the playwright wrote a drama about a hospital during a flu epidemic*|a drama about a hospital during a flu epidemic was written|the hospital drama was based on the playwright's experiences|the playwright's drama depicts life in a crowded hospital during a flu epidemic}.
sv|pl:the measurements|The measurements gathered by the satellite over the past decade {show*|shows|has shown|is showing} that the ice sheet is thinning faster than expected.
pron|sg:the company|After years of losses, the airline finally reported a profit, which {it*|they|them|those} attributed to lower fuel prices.
tense|the sentence describes a completed past action within a past narrative|After she arrived in New York in 1920, the artist quickly {found*|finds|will find|is finding} work designing sets for theaters on Broadway.
sv|sg:one|One of the most surprising findings of the study {was*|were|are|have been} that the birds could recognize individual human voices.
poss|singular possessive;the ideas belong to one philosopher|The {philosopher's*|philosophers|philosophers'|philosopher} ideas about justice continue to influence legal scholars.
fin|-|The ancient lighthouse at Alexandria, considered one of the wonders of the ancient world, {stood*|standing|to stand|having stood} for more than fifteen centuries before earthquakes destroyed it.
sv|pl:the streets|The narrow, winding streets of the old quarter, lined with shops selling spices and textiles, {lead*|leads|has led|is leading} eventually to the city's central square.
pron|pl:the poets|The poets of the Harlem Renaissance often drew on the rhythms of jazz and blues in {their*|its|it's|his or her} work.
tense|the sentence describes an action in progress at a past moment|When the power failed, the surgeons {were performing*|perform|will be performing|are performing} a delicate operation.
mod|the explorers|Running low on food and water, {the explorers decided to turn back before reaching the pole*|the decision to turn back before reaching the pole was made|the pole was never reached by the explorers|the explorers' decision was to turn back before reaching the pole}.
sv|sg:the debate|The debate over how best to protect the city's historic buildings from flooding {continues*|continue|are continuing|have continued} among residents and officials.
poss|plural possessive;the votes belong to many citizens|The election was decided by fewer than one hundred {citizens'*|citizen's|citizens|citizens's} votes.
fin|-|The vaccine, developed by a team of researchers working in laboratories on three continents, {protects*|protecting|to protect|having protected} against several strains of the virus.
sv|pl:the plans|The plans for the new library, which include a rooftop garden and a children's theater, {were*|was|is|has been} approved by the city council last week.
pron|sg:the nation|Each year, the nation commemorates the signing of {its*|their|it's|they're} constitution with a public holiday.
tense|the sentence describes an action completed before another past action|By the time the printing press arrived in the region, monks {had been copying*|copy|will copy|have been copying} manuscripts by hand for centuries.
sv|sg:the number|The number of species known to science {grows*|grow|are growing|have grown} by roughly fifteen thousand each year.
poss|possessive pronoun;the owner is the university|The university opened {its*|it's|its'|their} archives to the public for the first time.
fin|-|A thin layer of ash found in rocks around the world, laid down about sixty-six million years ago, {marks*|marking|to mark|having marked} the end of the age of dinosaurs.
mod|the critic|Impressed by the film's bold use of color, {the critic called it one of the most beautiful movies of the decade*|the film was called one of the most beautiful movies of the decade|one of the most beautiful movies of the decade was how the film was described|the critic's review called it one of the most beautiful movies of the decade}.
sv|pl:the forests|The vast forests of the Canadian north, which store enormous amounts of carbon, {play*|plays|has played|is playing} an important role in regulating the global climate.
pron|pl:the students|The students in the engineering class tested {their*|its|it's|his or her} bridge designs by loading them with sandbags.
tense|the sentence describes an action completed in the past|In 1848, gold {was discovered*|is discovered|will be discovered|is being discovered} at a sawmill in northern California.
sv|sg:the flock|The flock of pigeons that lives in the train station {has*|have|are|were} become a local attraction.
poss|singular possessive;the restoration belongs to one conservator|The {conservator's*|conservators|conservators'|conservator} careful restoration revealed colors that had been hidden for centuries.
`);
const FH3=L(`
sv|pl:the murals|The murals that Diego Rivera painted in Detroit in the 1930s, depicting workers on the city's automobile assembly lines, {are*|is|was|has been} considered among his finest works.
pron|sg:the orchestra|Despite losing much of its funding, the orchestra has maintained {its*|their|it's|they're} commitment to free concerts in public parks.
tense|the sentence describes an action completed before another past action|Long before European sailors reached the islands, Polynesian navigators {had traveled*|travel|will travel|have traveled} thousands of miles across the Pacific using only the stars and ocean swells as guides.
poss|plural possessive;the habitats belong to many animals|Rising temperatures are shrinking many {animals'*|animal's|animals|animals's} habitats in the high Arctic.
fin|-|The documentary's director, who spent two years living with a family of nomadic herders in Mongolia, {captures*|capturing|to capture|having captured} both the beauty and the hardship of their way of life.
mod|the economist|Using data from more than fifty countries, {the economist showed that access to banking improves small farmers' incomes*|access to banking was shown to improve small farmers' incomes|small farmers' incomes were shown to improve with access to banking|the economist's data showed that access to banking improves small farmers' incomes}.
sv|sg:the discovery|The discovery of thousands of footprints preserved in the dried mud of an ancient lakebed {has*|have|are|were} given researchers new insight into how early humans moved.
pron|pl:the members|The members of the jury listened carefully as the witness described what {they*|it|he or she|one} had seen, then asked several questions of their own.
tense|the sentence describes a habitual present action|Every autumn, the salmon {return*|returned|had returned|will have returned} from the ocean to the streams where they hatched.
sv|pl:the ruins|Hidden beneath the dense jungle canopy {were*|was|is|has been} the ruins of a city that had been abandoned for more than a thousand years.
poss|singular possessive;the breakthrough belongs to one physicist|The {physicist's*|physicists|physicists'|physicist} breakthrough made it possible to build much smaller lasers.
fin|-|The coral reef off the coast of Belize, one of the largest barrier reefs in the world, {supports*|supporting|to support|having supported} hundreds of species of fish.
sv|sg:the combination|The combination of warm water and abundant sunlight {makes*|make|are making|have made} the shallow bay an ideal habitat for seagrass.
pron|sg:the painting|The painting was stolen from the museum in 1911, and {its*|their|it's|they're} disappearance made headlines around the world.
tense|the sentence describes an action completed in the past (in 1963)|In 1963, the poet {read*|reads|will read|is reading} her work at a crowded gathering in Washington, DC.
sv|sg:everyone|Everyone who attended the lecture on deep-sea exploration {was*|were|are|have been} given a copy of the speaker's new book.
mod|the ancient city|Built on a series of terraces carved into a steep mountainside, {the ancient city was protected from invaders by its difficult terrain*|invaders were kept out of the ancient city by the difficult terrain|the difficult terrain protected the ancient city from invaders|the ancient city's steep terraces and difficult terrain protected it from invaders}.
poss|possessive pronoun;the owner is the company|The company has pledged to power all of {its*|it's|its'|their} factories with renewable energy by 2030.
fin|-|The bridge, which spans nearly two miles across the bay and was completed in 1937, {carries*|carrying|to carry|having carried} more than a hundred thousand vehicles each day.
sv|pl:the ideas|The ideas that the architect first sketched on a napkin during a dinner in 1958 {became*|becomes|has become|was becoming} the basis for one of the most famous buildings in Australia.
pron|pl:the scholars|Although the scholars disagreed about the manuscript's age, {they*|it|he or she|one} agreed that it had been copied from an older source.
tense|the sentence describes an action that began in the past and continues now|For more than two centuries, the newspaper {has published*|published|will be publishing|publishes} a daily weather report.
sv|sg:the swarm|The swarm of locusts that descended on the farmland in early summer {was*|were|are|have been} one of the largest ever recorded.
poss|plural noun (not possessive);the sentence simply refers to more than one hypothesis|Researchers proposed several {hypotheses*|hypothesis's|hypotheses'|hypothesises} to explain the unusual behavior.
fin|-|The museum's new wing, designed to resemble a wave breaking on the shore, {houses*|housing|to house|having housed} a collection of contemporary art.
mod|the students|After weeks of research in the city archives, {the students presented their findings to the historical society*|the historical society heard the students' findings|the findings were presented to the historical society|the students' findings were presented to the historical society}.
sv|pl:the buildings|The buildings that line the old harbor, many of them constructed by merchants in the 1700s, {have*|has|is having|was having} been carefully restored.
pron|sg:the government|The government announced that {it*|they|them|those} would spend two billion dollars on new public transit.
tense|the sentence describes a future event|When the new telescope begins operating next year, astronomers {will be able*|were able|have been able|had been able} to observe galaxies that formed shortly after the Big Bang.
sv|sg:the flock|The flock of snow geese migrating through the valley each spring {numbers*|number|are numbering|have numbered} in the hundreds of thousands.
poss|singular possessive;the letters belong to one soldier|The {soldier's*|soldiers|soldiers'|soldier} letters home describe the war in vivid detail.
fin|-|A team of engineers from the university, working with local farmers, {designed*|designing|to design|having designed} a low-cost system for purifying well water.
sv|pl:the causes|Among the causes of the fire {were*|was|is|has been} faulty wiring and a lack of working smoke detectors.
pron|pl:the children|The children in the study were asked to describe {their*|its|it's|his or her} favorite memories from early childhood.
tense|the sentence describes an action in progress at a past moment|While the archaeologists were excavating the tomb, a sudden rainstorm {flooded*|floods|will flood|is flooding} the site.
mod|the journalist|Determined to expose the company's unsafe practices, {the journalist spent a year working undercover in its factories*|a year was spent working undercover in the company's factories|the company's factories were investigated for a year|the journalist's year undercover exposed the company's unsafe practices}.
sv|sg:the list|The list of the city's historic landmarks, which has grown considerably over the past decade, {includes*|include|are including|have included} several buildings designed by women architects.
poss|plural possessive;the needs belong to many patients|The hospital redesigned its waiting rooms with {patients'*|patient's|patients|patients's} needs in mind.
fin|-|The rocks brought back from the Moon by the Apollo astronauts, now stored in a special laboratory in Houston, {continue*|continuing|to continue|having continued} to reveal new information about the Moon's history.
sv|pl:the footprints|The footprints of several dinosaurs, preserved in a layer of ancient mud, {show*|shows|has shown|is showing} that the animals traveled in groups.
pron|sg:the plant|The corpse flower, which blooms only once every several years, is named for the strong odor {it*|they|them|those} releases.
tense|the sentence describes an action completed before another past action|By the time the treaty was finally signed, the two nations {had been negotiating*|negotiate|will negotiate|have been negotiating} for nearly a decade.
sv|sg:each|Each of the thirty hand-painted tiles on the fountain {depicts*|depict|are depicting|have depicted} a scene from local folklore.
poss|possessive pronoun;the owner is the river|The Colorado River carved {its*|it's|its'|their} way through layers of rock to form the Grand Canyon.
fin|-|The young astronomer, using a small telescope set up in her backyard, {discovered*|discovering|to discover|having discovered} a comet that no one had observed before.
mod|the architect|Known for buildings that seem to float above the ground, {the architect designed a museum supported by a single slender column*|a museum supported by a single slender column was designed|a single slender column supports the architect's museum|the architect's museum rests on a single slender column of steel and glass}.
sv|pl:the paintings|The paintings that the artist created during her year in Morocco {reveal*|reveals|has revealed|is revealing} her fascination with light and color.
pron|pl:the geese|Canada geese often return to the same nesting sites year after year, and {they*|it|he or she|one} may live for more than twenty years.
tense|the sentence describes an action completed in the past|In 1953, scientists Rosalind Franklin, James Watson, and Francis Crick {contributed*|contribute|will contribute|are contributing} to the discovery of the structure of DNA.
sv|sg:the system|The system of canals that once carried goods across the region {has*|have|are|were} been partly restored for recreational boating.
poss|singular possessive;the invention belongs to one engineer|The {engineer's*|engineers|engineers'|engineer} invention reduced the amount of water needed to grow rice.
fin|-|The first edition of the dictionary, published in 1755 after nearly a decade of work, {defined*|defining|to define|having defined} more than forty thousand words.
sv|pl:the chemicals|The chemicals released by the damaged leaves of a tomato plant {warn*|warns|has warned|is warning} neighboring plants of an insect attack.
pron|sg:the company|The company recalled thousands of {its*|their|it's|they're} cars after discovering a problem with the brakes.
tense|the sentence describes an action that began in the past and continues now|Since the 1980s, the small coastal town {has become*|became|will become|becomes} a center for marine research.
sv|sg:the herd|The herd of wild horses that roams the barrier islands {is*|are|were|have been} descended from animals brought there centuries ago.
poss|plural possessive;the observations belong to several astronomers|The {astronomers'*|astronomer's|astronomers|astronomers's} observations confirmed that the star was orbited by at least three planets.
fin|-|The soup kitchen, run entirely by volunteers and funded by donations from local businesses, {serves*|serving|to serve|having served} more than five hundred meals each day.
mod|the pianist|Performing from memory, {the pianist played all thirty-two sonatas over eight evenings*|all thirty-two sonatas were played over eight evenings|eight evenings were needed to play all thirty-two sonatas|the pianist's performance of all thirty-two sonatas took eight evenings}.
sv|pl:the migrations|The seasonal migrations of wildebeest across the Serengeti {involve*|involves|has involved|is involving} more than a million animals.
pron|pl:the inventors|The inventors patented {their*|its|it's|his or her} design for a folding bicycle in 1893.
tense|the sentence describes an ongoing present condition|Today, the ancient city's ruins {attract*|attracted|had attracted|will have attracted} more than a million visitors each year.
sv|sg:a variety|A variety of factors, including rising temperatures and new diseases, {has*|have|are|were} contributed to the decline of the region's frogs.
poss|singular possessive;the diary belongs to one girl|The {girl's*|girls|girls'|girl} diary, written during the war, became one of the most widely read books of the century.
fin|-|The tall ships that once sailed between China and Europe, carrying tea and silk, {were*|being|to be|having been} among the fastest vessels of their time.
sv|pl:the leaves|The leaves of the sensitive plant, which fold inward when touched, {reopen*|reopens|has reopened|is reopening} after several minutes.
pron|sg:the museum|The museum returned the statue to the country where {it*|they|them|those} had been created more than two thousand years earlier.
tense|the sentence describes an action completed before another past action|Before she became a famous novelist, the author {had worked*|works|will work|has worked} as a teacher, a journalist, and a cook.
sv|sg:the series|This series of paintings, completed over the last decade of the artist's life, {explores*|explore|are exploring|have explored} themes of memory and loss.
poss|possessive pronoun;the owner is the plant|The Venus flytrap closes {its*|it's|its'|their} leaves in less than a second when an insect touches them.
fin|-|The archaeologists, working carefully with brushes and small picks, {uncovered*|uncovering|to uncover|having uncovered} a mosaic floor beneath the ruins.
mod|the team|Racing to finish before the rainy season, {the team completed the road in just four months*|the road was completed in just four months|just four months were needed to complete the road|the team's road was completed in just four months}.
sv|pl:the stars|The stars in the cluster, all of which formed from the same cloud of gas, {share*|shares|has shared|is sharing} a similar chemical makeup.
pron|pl:the beavers|Beavers build dams to create ponds where {they*|it|he or she|one} can safely store food for the winter.
tense|the sentence describes a completed past action within a past narrative|After years of rejection, the author finally {found*|finds|will find|is finding} a publisher for her first novel in 1997.
`);
const FH4=L(`
sv|pl:the observations|The observations recorded by astronomers at the ancient observatory {were*|was|is|has been} remarkably accurate for their time.
pron|sg:the village|The mountain village is known for {its*|their|it's|they're} handwoven wool blankets.
tense|the sentence describes an action completed in the past (in 1609)|In 1609, the astronomer {pointed*|points|will point|is pointing} a telescope at the night sky and observed the moons of Jupiter.
poss|plural possessive;the routes belong to several birds|Tiny trackers revealed the {birds'*|bird's|birds|birds's} migration routes across the Sahara.
fin|-|The statue, carved from a single block of marble by an unknown artist, {stands*|standing|to stand|having stood} in the center of the city's main square.
mod|the biologist|Studying the fish in a laboratory tank, {the biologist noticed that they changed color at night*|it was noticed that the fish changed color at night|the fish were noticed changing color at night|the biologist's observation was that the fish changed color at night}.
sv|sg:the collection|The collection of rare books donated by the family {fills*|fill|are filling|have filled} an entire room of the library.
pron|pl:the engineers|The engineers tested {their*|its|it's|his or her} prototype in a wind tunnel before building the full-size aircraft.
tense|the sentence describes an action that began in the past and continues now|Since 2012, the rover {has traveled*|traveled|will be traveling|travels} more than twenty miles across the surface of Mars.
sv|pl:the branches|The branches of the ancient olive tree, twisted by centuries of wind, {still produce*|still produces|has still produced|is still producing} fruit each autumn.
poss|singular possessive;the research belongs to one ecologist|The {ecologist's*|ecologists|ecologists'|ecologist} research shows that wolves help keep river ecosystems healthy.
fin|-|A small bakery in the town's historic district, famous for its sourdough bread, {opens*|opening|to open|having opened} at five o'clock every morning.
sv|sg:the amount|The amount of rain that falls on the island each year {varies*|vary|are varying|have varied} widely from one side to the other.
pron|sg:the university|The university has expanded {its*|their|it's|they're} program in marine science.
tense|the sentence describes an action completed before another past action|When the new highway opened, the old road {had been*|is|will be|has been} in use for more than a century.
sv|pl:the tunnels|The tunnels dug by the ancient miners {stretch*|stretches|has stretched|is stretching} for miles beneath the hills.
mod|the volunteers|Working through the night, {the volunteers filled thousands of sandbags before the flood arrived*|thousands of sandbags were filled before the flood arrived|the flood arrived after thousands of sandbags were filled|the volunteers' thousands of sandbags were all filled before the flood arrived}.
poss|possessive pronoun;the owner is the museum|The museum is celebrating the fiftieth anniversary of {its*|it's|its'|their} founding.
fin|-|The river, swollen by weeks of heavy rain, {overflowed*|overflowing|to overflow|having overflowed} its banks and flooded the valley.
sv|sg:each|Each of the mountain's three peaks {offers*|offer|are offering|have offered} a different view of the valley below.
pron|pl:the dancers|The dancers stretched {their*|its|it's|his or her} muscles carefully before the performance.
sv|pl:the notes|The notes that the composer scribbled in the margins of the score {reveal*|reveals|has revealed|is revealing} how often she revised her work.
`);
assign([['028752cd',1],['02913383',1],['035fd57e',1],['0560b2b8',1],['0aebdf5f',1],['0ff8477b',1],['100269ad',1],['12bd5b75',1],['1309e256',1],['1448f43f',1],['15d6d837',1],['166efaa2',1],['1684b237',1],['175df826',1],['1d971f75',1],['1e274153',1],['20a6a4ed',1],['21168f2d',1],['265e7f4c',1],['29c9be28',1],['2d6f8304',1],['2ee50d41',1],['2f787240',1],['31362d2d',1],['33e7cedf',1],['35360da9',1],['353890a1',1],['3580533b',1],['35ae047d',1],['36e89f74',1],['3a35ddd1',1],['42cc9236',1],['430d929a',1],['4320b4ad',1],['4450d4fd',1],['4a90a978',1],['4aa28ac3',1],['4bed4658',1],['50445680',1],['50801257',1],['52b61716',1],['56770dda',1],['576b2c70',1],['57998dd3',1],['588887b9',1],['59e41600',1],['5ad2a12c',1],['60a4c088',1],['674e59a3',1],['6adff39a',1],['6bc907c9',1],['6d247c13',1],['6e5bf3a8',1],['74253458',1],['768c206b',1],['775f3eb9',1],['77bf77cd',1],['7b419faf',1],['7c48a6dd',1],['7f69628d',1],['81ac953e',1],['83617355',1],['843f92af',1],['856b495d',1],['898f182c',1],['8cdf6472',1],['8df848c1',1],['94de423a',1],['96c720af',1],['96e5da01',1],['975eda7c',1],['97b62fab',1],['97df6650',1],['983d33fa',1],['988c78eb',1],['a03d332c',1],['a0ff56d6',1],['a94b7fd6',1],['acf454af',1],['b260c65a',1],['b5b74c3f',1],['b7363ba2',1],['bce9910f',1],['bd11fe93',1],['c102f9b0',1],['c52652c9',1],['c5d39bc7',1],['cd4b1a7e',1],['cf08e2fd',1],['d1482e27',1],['d46ac7e7',1],['d47bb0a4',1],['d4f173ec',1],['db2e480a',1],['db4e3819',1],['dbd78791',1],['e2759b92',1],['e31b0056',1],['e38b3e4f',1],['e3b72630',1],['e4314288',1],['e62241b7',1],['e6f2dba6',1],['e8926747',1],['e92a7ad3',1],['ec08463d',1],['eee7536f',1],['f0f9bf8f',1],['f339ee39',1],['f40ca576',1],['fff4c7f4',1],['003f22c8',2],['013359a0',2],['1ee7b429',2],['1f8cd95f',2],['20ea68b7',2],['28166dc6',2],['2c49940e',2],['3595a991',2],['36944347',2],['39eb530f',2],['43b88827',2],['4c06427b',2],['4c9a2aee',2],['4f2ff5f2',2],['56315bd0',2],['59209b6d',2],['6174a5b6',2],['6205f7e4',2],['67614549',2],['684b8bd2',2],['69f031ab',2],['6e193b19',2],['6f08641e',2],['75f49353',2],['7a0d9031',2],['7c766ceb',2],['7f1df833',2],['80dae197',2],['819c443d',2],['897a01c6',2],['8d53e7a0',2],['96a904c5',2],['97e7bedc',2],['9e61b9a2',2],['9eb43963',2],['9f737b2a',2],['a03008de',2],['a14eef71',2],['ac7b8d04',2],['b85c19ed',2],['b8e13a74',2],['c437dd53',2],['c8607bdf',2],['cd2443c0',2],['d2cf0e11',2],['dd428136',2],['dd6a0326',2],['de24f816',2],['de3dd17d',2],['e44db0a0',2],['eeb14722',2],['f1c5157d',2],['f40b447c',2],['f570cece',2],['f64bb86e',2],['0bcb4417',3],['0fe5ce68',3],['16740ab4',3],['18382e67',3],['188f7e3c',3],['1a61e2ae',3],['1c65db8f',3],['1e41ed45',3],['2784cbaf',3],['2b6e1c06',3],['2bca654a',3],['2cb1ee22',3],['2dd1b8bf',3],['329255db',3],['354bfcc0',3],['37e5c794',3],['3a1239d2',3],['3bceeb93',3],['3daf126e',3],['4c335aea',3],['505054e3',3],['512f0ac9',3],['5b8f9cf2',3],['5fd86f4b',3],['61160f0a',3],['772835db',3],['81f09e07',3],['863065c7',3],['872a002e',3],['8a9d2f4e',3],['8b017d4e',3],['908a76b8',3],['9127635a',3],['9994ae0d',3],['99dedf36',3],['9df6da04',3],['a2816c7f',3],['a30567fd',3],['a75d5984',3],['aa443c4b',3],['ae439895',3],['b0fb36ad',3],['b32eab9f',3],['b369d54c',3],['b74f676f',3],['c7cb5186',3],['c88ba1b7',3],['c91ef0f0',3],['c9a677e9',3],['d222f7d9',3],['d2b81427',3],['dab8b8ee',3],['dc645172',3],['dfbf5d33',3],['e060dd6b',3],['ea0aa676',3],['ecba68b5',3],['ee4aa2aa',3],['f0864217',3],['f10b7ce4',3],['f4fd123c',3],['f768090a',3],['fced396a',3]],{1:[...FE,...FE2,...FE3,...FE4],2:[...FM,...FM2,...FM3],3:[...FH,...FH2,...FH3,...FH4]},make);
})();
