/* Question-bank set: Transitions (Expression of Ideas).
   Three new questions for each source item, matched to its difficulty.
   Each line: correct transition | text before the blank | text after the blank. */
(()=>{const{pick,shuffle,W,add,assign}=RX;
const G={contrast:['However','In contrast','Nevertheless','Even so','Conversely','Instead','Still','By contrast','That said','Regardless','On the other hand'],
cause:['Therefore','As a result','Consequently','Thus','Accordingly','For this reason','Hence','As such'],
addition:['Moreover','Additionally','Furthermore','In addition','Besides'],
example:['For example','For instance'],
time:['Later','Afterward','Subsequently','Finally','Meanwhile','Previously','Eventually','Then','Today','Soon','At first'],
similar:['Similarly','Likewise','By the same token'],
clarify:['In other words','That is','Specifically','Indeed','In fact','Actually','To put it another way'],
summary:['In short','In sum','Overall','To sum up'],
concession:['Granted','Admittedly']};
const D={contrast:'signals a contrast or a shift away from what came before',cause:'signals a result or conclusion that follows from what came before',addition:'adds a separate point of the same kind',example:'introduces a specific example of the claim before it',time:'marks a step in a sequence of events',similar:'introduces a parallel case that resembles the one before it',clarify:'restates or sharpens the point just made',summary:'sums up the points before it',concession:'admits a point that partly supports the opposing view before the text turns to its main claim'};
const NO={addition:['similar','clarify','summary'],similar:['addition'],clarify:['addition','example','summary','cause','contrast'],example:['clarify'],summary:['cause','clarify','addition'],cause:['summary','time'],contrast:['time','concession','clarify'],time:['contrast','cause','summary'],concession:['contrast']};
const grp=w=>Object.keys(G).find(k=>G[k].includes(w));
const Q='Which choice completes the text with the most logical transition?';
const make=(src,l,line)=>{const[w,a,b]=line.split('|');const g=grp(w);if(!g)throw new Error('no group '+w);
 let others,ds;for(let t=0;t<40;t++){others=shuffle(Object.keys(G).filter(k=>k!==g&&!NO[g].includes(k)&&!(NO[k]||[]).includes(g))).slice(0,3);ds=others.map(k=>pick(G[k]));if(ds.some(d=>d.length>=w.length))break}
 add(src,'Expression of Ideas',l,'Transitions',a+' ______ '+b,Q,[w+',',...ds.map(d=>d+',')],
  W(`The sentence after the blank ${D[g]}, so "${w}" is the logical choice.`,ds.map((d,i)=>`"${d}" ${D[others[i]]}, which doesn't match how the two sentences relate.`)))};
const L=s=>s.trim().split('\n').map(t=>t.trim()).filter(Boolean);
const TE=L(`
However|Most cacti store water in their thick stems and can survive long dry spells.|a few species grow in rain forests, clinging to tree branches where rain falls almost daily.
For example|Many birds use tools to get food.|some crows bend twigs into hooks to pull insects out of tree bark.
As a result|The bakery switched to a larger oven last spring.|it can now make twice as many loaves each morning.
Later|The town library first opened in a single rented room above a hardware store.|it moved into a two-story brick building on Main Street.
In addition|Community gardens give city residents a place to grow fresh vegetables.|they offer neighbors a chance to meet and work together.
Similarly|Honeybees perform a "waggle dance" to show other bees where flowers are.|some ants leave scent trails that lead their nestmates to food.
Therefore|The bridge was found to have several cracked support beams.|city officials closed it to traffic until repairs could be made.
However|Early telephones were expensive and rare.|within a few decades they had become common in homes across the country.
For instance|Some musical instruments are made from unexpected materials.|a few orchestras perform on violins carved from ice.
Finally|To make the clay pot, Amaya first shaped the base and then built up the walls with coils.|she smoothed the surface and set the pot aside to dry.
Moreover|Walking to school saves families money on gas.|it gives students a chance to get exercise before class.
Consequently|The river flooded its banks three times in one summer.|farmers in the valley moved their fields to higher ground.
In contrast|Sea turtles spend nearly their entire lives in the ocean.|tortoises live only on land and can drown in deep water.
Afterward|The volunteers spent the morning picking up trash along the beach.|they sorted the bottles and cans for recycling.
For example|Some plants can move in response to touch.|the leaves of the sensitive plant fold up within seconds when brushed.
However|The new park was planned to open in May.|heavy spring rains delayed construction until late July.
As a result|The school added a second bus route this year.|fewer students now arrive late in the morning.
Additionally|The museum's new wing will display paintings from local artists.|it will include a classroom for weekend art lessons.
Instead|Rodrigo didn't write his report on a computer.|he wrote it by hand in a notebook and then typed it later.
Thus|Owls have very large eyes compared with the size of their heads.|they can see well enough to hunt at night.
Meanwhile|Lena set up the tents at the campsite.|her brother gathered firewood from the nearby woods.
Likewise|Dolphins use sounds to locate objects in murky water.|bats use echoes from their high-pitched calls to find insects in the dark.
For instance|Many everyday products contain recycled plastic.|some park benches are made almost entirely from old milk jugs.
However|Gold is a valuable metal.|it is too soft to be used by itself for most tools.
Eventually|The first version of the team's robot kept tipping over.|after many changes to its wheels and weight, it learned to climb small ramps.
In addition|The class trip will include a tour of the science center.|students will watch a live demonstration in the planetarium.
Therefore|The recipe called for fresh basil, but the store had run out.|Ji-woo used dried basil instead.
For example|Some animals change color with the seasons.|the arctic fox has a white coat in winter and a brown coat in summer.
However|Most spiders spin webs to catch their prey.|jumping spiders hunt by leaping onto insects from a distance.
As a result|The town built a new skate park last year.|fewer teenagers now skate in parking lots downtown.
Previously|The orchestra now performs in a modern concert hall.|it played in a school auditorium with uncomfortable folding chairs.
Moreover|Solar panels can lower a household's electricity bills.|they reduce the amount of pollution created by power plants.
In contrast|The desert is extremely hot during the day.|temperatures can drop close to freezing at night.
For instance|Many words in English come from other languages.|"kindergarten" comes from German and "piano" comes from Italian.
Consequently|The soccer field was covered in ice.|the coach moved practice into the gym.
Then|Kofi measured the flour and sugar carefully.|he mixed them with the eggs and butter.
However|The movie received poor reviews from critics.|it became one of the most popular films of the year.
Similarly|Maple trees lose their leaves in autumn to save water over the winter.|oak trees drop most of their leaves as the weather turns cold.
Additionally|The new phone has a longer-lasting battery than older models.|it takes sharper photos in low light.
Thus|The pond freezes solid during especially cold winters.|the frogs that live there must bury themselves in the mud at the bottom to survive.
For example|The city offers several free activities in the summer.|residents can attend outdoor concerts every Friday evening.
However|Penguins are birds.|they cannot fly and instead use their wings to swim.
Afterward|The students planted sunflower seeds in small paper cups.|they placed the cups on a sunny windowsill and watered them daily.
Therefore|The museum was crowded on weekends.|Elena decided to visit on a quiet Tuesday afternoon.
In addition|Learning a musical instrument can improve memory.|it can help students practice patience and focus.
Instead|The architect didn't design a tall tower for the new library.|she created a low building that spreads out across a garden.
For instance|Some foods are eaten in different ways around the world.|rice is a breakfast food in many countries.
Nevertheless|The hikers were tired after climbing all morning.|they kept going until they reached the top of the mountain.
As a result|The company started offering its workers a free lunch.|more employees began eating together in the cafeteria.
Likewise|Camels can go many days without drinking water.|some desert lizards get nearly all the water they need from the insects they eat.
Finally|The first step in making paper is soaking plant fibers in water.|the wet pulp is pressed flat and left to dry into sheets.
Moreover|The bike path is safer than riding on the busy road.|it passes through a quiet forest with beautiful views.
However|Most volcanoes are found near the edges of Earth's tectonic plates.|a few, like those in Hawaii, form in the middle of a plate.
Consequently|The library extended its hours during exam week.|students had more time to study in a quiet place.
For example|Some birds travel enormous distances each year.|the arctic tern flies from the Arctic to the Antarctic and back again.
Then|Mariana read the directions for the science kit twice.|she carefully connected the wires to the small battery.
In contrast|Lions live in groups called prides.|tigers usually live and hunt alone.
Additionally|The new science lab has updated microscopes.|it has a large sink for cleaning equipment after experiments.
Therefore|The train was delayed by nearly an hour.|Omar missed the beginning of his cousin's graduation.
For instance|Many plants have clever ways of spreading their seeds.|dandelion seeds float on the wind like tiny parachutes.
However|The store's prices are usually low.|its selection of fresh fruit is limited.
Later|At first, Priya found the new language difficult to pronounce.|after months of practice, she could hold long conversations with native speakers.
In addition|The park has two playgrounds.|it has a walking trail that circles a small lake.
As a result|The farm planted rows of flowers between its crops.|more bees visited the fields and pollinated the fruit trees.
Similarly|Chameleons change color to communicate with other chameleons.|some squid flash patterns on their skin to send signals to one another.
Thus|The ice on the lake was only a few centimeters thick.|park rangers warned visitors not to walk on it.
For example|Some insects look like other objects to avoid being eaten.|the walking stick looks just like a small twig.
However|The test was supposed to last one hour.|most students finished in less than forty minutes.
Meanwhile|The chef prepared the soup in the kitchen.|the servers set the tables in the dining room.
Moreover|Reading before bed can help people relax.|it can expand their vocabulary over time.
Consequently|The road to the beach was closed for repairs.|visitors had to take a longer route along the cliffs.
For instance|Many sports have changed their rules over time.|basketball originally had no three-point line.
In contrast|Some trees live only a few decades.|certain bristlecone pines have lived for thousands of years.
Afterward|The team finished painting the mural in the afternoon.|they celebrated with a picnic in the park across the street.
Therefore|The apples on the top branches were too high to reach.|Keiko used a long-handled picker to bring them down.
Additionally|Riding a bike is good exercise.|it's a cheap way to get around town.
However|The forecast called for sunny skies all weekend.|a sudden storm rolled in on Saturday afternoon.
For example|Some animals sleep in unusual positions.|flamingos often sleep while standing on one leg.
As a result|The bus company added electric buses to its fleet.|the air along the busiest routes became noticeably cleaner.
Likewise|The lighthouse keeper recorded the weather every morning.|the ship's captain wrote down wind speeds in a logbook at dawn each day.
Finally|The recipe says to chop the vegetables and cook them in oil.|season the dish with salt and pepper before serving.
In addition|The apartment is close to a subway station.|it's a short walk from a large grocery store.
However|Most frogs lay their eggs in water.|some tree frogs lay their eggs on leaves hanging above ponds.
Thus|The paint was still wet on the classroom walls.|the teacher held the lesson outside in the courtyard.
For instance|Several popular foods were discovered by accident.|potato chips were reportedly first made when a cook sliced potatoes extra thin.
Instead|Nadia didn't take the elevator to the fifth floor.|she climbed the stairs to get some exercise.
Consequently|The tomato plants didn't get enough sunlight in the shady yard.|they produced only a handful of small tomatoes.
Moreover|The new bridge shortens the drive to the city by twenty minutes.|it includes a wide lane for bicycles and walkers.
In contrast|Cats often sleep for most of the day.|horses usually sleep only a few hours in total.
Then|First, the volunteers unloaded the boxes of books from the truck.|they arranged the books on shelves by subject.
For example|Many animals help keep ecosystems healthy.|earthworms break down dead leaves and enrich the soil.
However|The city hoped the new stadium would bring in tourists.|attendance at games has been lower than expected.
As a result|Mateo practiced his speech every night for a week.|he spoke clearly and confidently on the day of the presentation.
Additionally|The hotel offers a free breakfast.|guests can borrow bicycles to explore the town.
Similarly|Sunflowers turn their heads to follow the sun when they're young.|some young bean plants tilt their leaves toward the light during the day.
Eventually|The small bookstore struggled in its first year.|word spread about its friendly staff, and it became a neighborhood favorite.
For instance|Some buildings are designed to stay cool without air conditioning.|thick stone walls and small windows keep heat out of many desert homes.
Therefore|The gym's pool was being cleaned.|the swim team held its practice at a nearby high school.
Nevertheless|The recipe seemed complicated at first.|Ana followed each step carefully and the bread turned out perfectly.
In addition|The zoo recently opened a new reptile house.|it added a feeding show for the penguins.
`);
const TE2=L(`
However|Some people think bats are blind.|most bats can see quite well, and many also use echoes to find their way.
For example|Several animals can regrow lost body parts.|a starfish can regrow an arm that has been damaged.
As a result|The farmers' market moved to a larger parking lot.|twice as many vendors were able to sell their goods.
Later|The old factory sat empty for many years.|it was turned into apartments and small shops.
In addition|The new library card lets residents borrow books.|it gives them free access to online language lessons.
Therefore|Sand from the beach kept blowing onto the highway.|workers planted tall grasses along the dunes to hold it in place.
In contrast|Alligators have wide, rounded snouts.|crocodiles have narrower, pointed snouts.
Afterward|The students interviewed older residents about the history of the town.|they turned the interviews into a short documentary.
Moreover|Drinking enough water helps the body stay cool.|it helps muscles work properly during exercise.
Consequently|The ice cream truck's freezer broke down on the hottest day of the summer.|the driver had to give away most of the ice cream before it melted.
For instance|Many cities have turned old railroad tracks into parks.|an elevated rail line in one city now has gardens and walking paths.
However|The puzzle looked easy on the box.|it took the whole family three evenings to finish.
Similarly|Beavers build dams that create ponds for many other animals.|prairie dogs dig burrows that other creatures later use as homes.
Thus|The power went out during the storm.|the family ate dinner by candlelight.
Finally|The gardener dug a hole and placed the young tree inside it.|she filled the hole with soil and watered the tree deeply.
Additionally|The new sneakers are light and comfortable.|they're made partly from recycled ocean plastic.
For example|Some vegetables can be grown indoors.|lettuce grows well in a sunny window box.
Instead|The students didn't present their project with slides.|they acted out a short play about the topic.
As a result|The town painted bright crosswalks near the elementary school.|drivers now slow down more often in that area.
However|Whales live in the ocean.|they are mammals and must swim to the surface to breathe air.
Meanwhile|Carlos cleaned the kitchen after dinner.|his sister walked the dog around the block.
Therefore|The cookies were burning on the bottom.|Grace lowered the oven temperature for the next batch.
In addition|The class learned how to identify constellations.|they used a telescope to look at the craters on the Moon.
For instance|Some musical styles blend traditions from different places.|some bands mix traditional folk melodies with electronic beats.
In contrast|Hummingbirds flap their wings dozens of times per second.|eagles often soar for long periods without flapping at all.
Then|Aisha printed her essay.|she read it aloud to catch any mistakes she had missed.
Moreover|The new trail is well marked.|it has benches every half mile for hikers who need a rest.
Consequently|The orchestra's lead violinist was sick.|another musician played the solo at the concert.
Likewise|The students in the art club donated their paintings to the hospital.|members of the woodworking club built bookshelves for the children's ward.
However|Many people expected the new restaurant to fail.|it has been full almost every night since it opened.
For example|Some dogs are trained to help people with their jobs.|some dogs work at airports to sniff luggage for forbidden items.
As a result|The city planted hundreds of trees along its streets.|the sidewalks are now shaded and cooler in the summer.
Previously|The bakery now sells bread in four different shops.|it sold loaves only from a small window in the baker's house.
Additionally|Composting reduces the amount of trash sent to landfills.|it creates rich soil for gardens.
Thus|The storm knocked down several power lines.|schools across the county closed for the day.
For instance|Several animals use mud to build their homes.|some swallows make nests from pellets of mud.
However|The movie theater was nearly empty on Monday.|it was completely sold out by Friday night.
Eventually|Ravi couldn't ride a bike without training wheels at first.|after weeks of practice, he could ride all the way around the park.
In addition|The museum offers guided tours in five languages.|it has free audio guides for visitors who want to explore alone.
Therefore|The well in the village had dried up.|residents had to walk to a spring two miles away for water.
In contrast|Some birds migrate thousands of miles each winter.|cardinals stay in the same area all year long.
Afterward|The firefighters put out the small kitchen fire.|they checked the walls to make sure no flames were hidden inside.
For example|Several sports are played on ice.|curling involves sliding heavy stones toward a target.
Moreover|The new playground is accessible to children who use wheelchairs.|it has shaded areas where parents can sit.
However|Tomatoes are usually thought of as vegetables.|scientists classify them as fruits because they contain seeds.
As a result|The community center started offering free tutoring.|more students have been turning in their homework on time.
Similarly|Some people use calendars to keep track of their plans.|others write their appointments in small notebooks.
Consequently|The cat kept knocking plants off the windowsill.|Hana moved the plants to a high shelf.
For instance|Some animals communicate using colors.|certain fish brighten their scales when they are ready to defend their territory.
Instead|Tomas didn't buy a new desk for his room.|he built one from wood left over from a fence project.
Finally|The students gathered data on the local stream for a month.|they presented their findings at the city council meeting.
In addition|The school garden provides vegetables for the cafeteria.|it gives students a place to study plants up close.
However|Octopuses have no bones.|they are strong enough to open jars and move heavy rocks.
Thus|The ferry only runs twice a day.|travelers to the island must plan their trips carefully.
For example|Many cities celebrate their history with festivals.|one coastal town holds a parade every year to honor its fishing fleet.
Then|Keisha checked the map to find the trailhead.|she filled her water bottle and started the hike.
Moreover|Cooking at home is usually cheaper than eating out.|it lets people choose healthier ingredients.
In contrast|Some cheeses are aged for years.|fresh cheeses like ricotta are ready to eat within days.
As a result|The city repaved the old road last summer.|drivers no longer have to swerve around potholes.
Likewise|The bakery donates its unsold bread to a local shelter each night.|the grocery store next door gives away fruit that's about to expire.
However|The book's first chapter is slow.|the story becomes exciting once the main character leaves home.
For instance|Some jobs require workers to travel often.|flight attendants may visit several cities in a single week.
Therefore|Maya wanted to improve her running time.|she began training three mornings a week.
Additionally|The park offers free yoga classes on Saturdays.|it hosts outdoor movies during the summer.
Meanwhile|The bread dough rose in a warm corner of the kitchen.|Daniel chopped vegetables for the soup.
However|Lightning often strikes tall objects.|it can also strike open fields and bodies of water.
Consequently|The soccer team lost its star player to an injury.|the coach had to change the team's strategy.
For example|Some birds copy sounds they hear.|parrots can learn to imitate human speech.
Later|The town's first school had only one classroom.|it grew into a campus with several buildings.
In addition|The recycling center accepts glass and paper.|it takes old electronics such as phones and laptops.
As a result|The bus arrived early for once.|Samir had time to buy breakfast before class.
In contrast|Rabbits are born without fur and with their eyes closed.|hares are born with fur and can see right away.
Thus|The plant's leaves were turning yellow from too much water.|Bella began watering it only once a week.
For instance|Many everyday inventions came from space research.|some scratch-resistant lenses used in eyeglasses were first developed for astronauts.
However|The lake looks shallow from the shore.|it is more than fifty feet deep in the middle.
Moreover|Planting trees helps clean the air.|trees provide homes for birds and insects.
Afterward|Lucia finished her shift at the animal shelter.|she stopped at the store to buy cat food for her own pets.
Similarly|Some people relax by listening to music.|others unwind by drawing or painting.
Therefore|The museum's roof had begun to leak.|the staff moved the most valuable paintings to another room.
For example|Some festivals celebrate the harvest.|many towns hold pumpkin festivals in the fall.
Instead|The family didn't fly to the reunion.|they drove across the country and visited parks along the way.
In addition|The soccer camp teaches passing and shooting skills.|it teaches players how to warm up properly to avoid injuries.
Consequently|Too many people visited the fragile cave in one summer.|park officials now limit the number of daily visitors.
However|Some people believe goldfish have very short memories.|studies show they can remember things for months.
`);
const TM=L(`
However|For decades, researchers assumed that the small desert lizard was active only during the day. Recent footage from infrared cameras placed near its burrows has changed that view.|the lizards were recorded hunting beetles well after sunset on warm summer nights.
For example|Ecologist Dana Whitfield argues that small changes to city landscapes can support pollinators.|she found that replacing a single lawn with native wildflowers doubled the number of bee species visiting the yard.
As a result|In the 1990s, the Harlow River was heavily polluted by runoff from nearby farms. Over the next two decades, farmers planted wide strips of grass along its banks to filter the water.|fish populations that had disappeared from the river began to return.
Specifically|The architect designed the community center to use as little energy as possible.|its walls contain thick layers of insulation made from recycled denim.
In contrast|Most glass sculptors work with molten glass heated to more than a thousand degrees. Artist Corinne Sato takes a colder approach.|she cuts and polishes sheets of glass that she never heats at all.
Moreover|The new subway line connects three neighborhoods that previously had no rail service.|it includes elevators at every station, making the system easier to use for riders with disabilities.
Consequently|Historians had long relied on a single surviving diary to describe daily life in the small mining town. In 2015, a box of hundreds of letters written by the town's residents was found in an attic.|researchers now have a much fuller picture of the community.
Nevertheless|The novel's plot is loosely organized, skipping forward and backward in time without warning.|many readers find the book easy to follow because each chapter focuses on a single vivid scene.
Similarly|Some early computers filled entire rooms and required teams of operators.|early television cameras were so large that they had to be moved on wheeled carts.
Thus|Chemist Arjun Patel discovered that a certain mushroom breaks down plastic foam when grown on it. The process takes only a few weeks.|the mushroom may offer a way to reduce the amount of foam packaging in landfills.
In addition|The documentary uses interviews with fishers to show how the coastline has changed.|it includes satellite images that reveal how far the shoreline has moved over fifty years.
Instead|Many museums display ancient pottery behind glass so visitors can only look at it. The Rivera Museum has taken a different approach.|it lets visitors handle carefully made copies of each piece.
For instance|Certain plants have evolved to survive in soils that contain high levels of metals.|some mustard plants absorb nickel from the soil and store it in their leaves.
However|Many people think of deserts as lifeless places. In reality, the Sonoran Desert supports thousands of species of plants and animals.|its ecosystem is considered one of the most diverse of any desert in the world.
As such|The sculpture garden is open to the public at no cost and is maintained by volunteers.|it depends heavily on donations from visitors and local businesses.
Meanwhile|In the early 1900s, many families in the region farmed cotton.|families in the nearby mountains raised sheep and sold their wool.
Accordingly|The city council learned that most residents in the eastern district lived more than a mile from a grocery store.|it approved funding for a new market in the district.
Still|The team's first prototype of the water filter removed nearly all bacteria from river water.|it was too heavy for hikers to carry, so the designers kept working.
Likewise|Painter Elena Brandt often leaves parts of her canvases bare so that viewers must imagine what is missing.|composer Tomas Ferro includes long silences in his music to invite listeners to fill in the gaps.
Furthermore|The study found that students who took short breaks while studying remembered more of what they had read.|those students reported feeling less tired at the end of the study session.
In other words|Biologists describe the ocean sunfish as "pelagic."|it spends its life in the open ocean rather than near the coast or the sea floor.
Subsequently|The engineers tested the bridge design using a small model in a wind tunnel.|they built a full-size section of the bridge to confirm the results.
By contrast|Traditional cameras capture an image through a single lens.|the compound eyes of insects gather light through thousands of tiny lenses at once.
Therefore|Sociologist Miriam Cole surveyed residents of a neighborhood before and after a new park was built. After the park opened, residents reported knowing more of their neighbors by name.|Cole concluded that shared public spaces can strengthen community ties.
For example|Some authors write the last chapter of a novel first.|novelist Grace Okafor says she always knows how a story ends before she writes the opening scene.
However|Astronomers once believed that all planets form at roughly the same distance from their stars. Discoveries of enormous gas planets orbiting very close to their stars challenged that idea.|scientists now think some planets move inward after they form.
In addition|Wetlands absorb floodwaters during heavy storms, protecting nearby towns.|they provide habitat for migrating birds.
Indeed|The chef's new cookbook focuses on simple meals.|most of its recipes use fewer than six ingredients.
As a result|Beginning in 2012, the town required new buildings to have reflective white roofs.|average summer temperatures downtown have dropped slightly.
Nevertheless|The glacier has been shrinking for decades due to rising temperatures.|it still covers more than forty square miles of the mountain range.
Later|Musician Lila Haddad began her career performing traditional songs in small cafes.|she released albums that blended those songs with jazz and pop.
In contrast|Most species of bamboo grow in warm, wet climates.|a few species thrive high in the mountains, where snow falls each winter.
Thus|The photographs were stored in a damp basement for more than forty years. Many of them had faded or grown mold.|restoring the collection required months of careful work.
Moreover|The nonprofit teaches adults how to repair broken household items.|it runs a lending library of tools that members can borrow for free.
Consequently|A drought in the region lasted nearly three years. Farmers who relied on rain to water their crops suffered major losses.|many began installing systems to collect and store rainwater.
For instance|The author's poems often describe ordinary objects in surprising ways.|one poem compares a kitchen colander to a night sky full of stars.
Even so|Critics praised the play's dialogue and acting.|some noted that its second act was too long.
Additionally|The new vaccine storage units keep medicine cold without electricity.|they are light enough to be carried by health workers on foot.
Similarly|Honeybee colonies divide their work among different groups of bees.|termite colonies include workers, soldiers, and reproductive members with distinct roles.
Eventually|At first, the inventor's folding bicycle sold poorly because it was expensive.|as production costs fell, the bike became popular with commuters in crowded cities.
However|The ancient city was long thought to have been abandoned suddenly after an earthquake. New excavations reveal that residents rebuilt many damaged homes.|the city was likely abandoned gradually over several generations.
Therefore|The company's survey showed that most customers bought its products online.|it closed several of its physical stores and expanded its website.
For example|Many species of fish change their behavior in response to moonlight.|some reef fish spawn only on nights close to a full moon.
Instead|Most early maps of the region showed only roads and towns. Cartographer Ines Duarte took a different approach in her 1890 map.|she recorded the names of streams, hills, and forests used by local farmers.
As a result|The hospital added a garden where patients could sit outside.|patients who visited the garden reported feeling less stress.
In addition|The program trains young people to become electricians.|it helps them find paid apprenticeships after they complete their coursework.
Meanwhile|Along the northern coast, sea ice forms early each winter.|farther south, the bays often remain open water until January.
Consequently|The rare flower blooms only once every several years and only for a single night.|few botanists have ever seen it in bloom.
That is|The museum's new exhibit is interactive.|visitors can touch, move, and rearrange many of the objects on display.
However|Many people assume that electric cars are a recent invention.|electric vehicles were common on city streets in the early 1900s.
Thus|The old mill sits on a fast-moving river that never freezes.|it was able to grind grain throughout the winter when other mills had to stop.
Likewise|Some architects design buildings that imitate the shapes of shells.|some engineers design ships whose hulls copy the smooth skin of dolphins.
Furthermore|The study showed that the new teaching method improved students' math scores.|it increased the number of students who said they enjoyed math.
In contrast|The poet's early work is full of long, complex sentences.|her later poems are short and use only a few simple words.
For instance|Some animals use the Earth's magnetic field to navigate.|sea turtles appear to use it to return to the beaches where they hatched.
Nevertheless|The recipe calls for an unusual combination of chocolate and chili pepper.|most people who try the dessert say they enjoy it.
As such|The research station is located more than two hundred miles from the nearest town.|its scientists must bring enough food to last several months.
Then|The potters dug clay from the riverbank and cleaned out the stones.|they shaped the clay into bowls and fired them in an outdoor kiln.
Accordingly|The library found that many patrons wanted to read books on their phones.|it added thousands of e-books to its online collection.
In addition|The mural celebrates the neighborhood's history.|it honors several local residents who helped found the community center.
However|The bird was thought to have disappeared from the island more than a century ago. In 2019, a team of biologists recorded its distinctive call in a remote valley.|the species may have survived in small numbers all along.
Therefore|Each of the town's bridges was built from wood more than eighty years ago. Inspectors found that several had begun to rot.|the town began replacing them with steel bridges.
Similarly|The dancer uses her movements to tell stories about her grandparents' lives.|the painter next door uses bright colors to portray scenes from his childhood.
For example|Some cities have found creative ways to reduce traffic.|one city turned several downtown streets into pedestrian-only zones on weekends.
Moreover|The solar-powered lamps provide light for families in villages without electricity.|they cost less to use over time than kerosene lamps.
Consequently|The valley's soil is rich in minerals deposited by an ancient river.|it has long been one of the most productive farming regions in the state.
Still|The company's new phone sold well in its first month.|reviewers criticized its short battery life.
Afterward|The students collected water samples from three different ponds.|they examined the samples under microscopes to identify tiny organisms.
In fact|The author's novels are popular with readers of all ages.|her most recent book was read by more adults than children.
In contrast|Most modern ships are made of steel.|some small fishing boats are still built from wood using traditional methods.
Thus|The parrot species eats mainly the seeds of a single type of palm tree.|its survival depends on the health of those trees.
`);
const TH=L(`
Granted|Some critics dismiss the composer's film scores as too sentimental to be taken seriously.|a few of the scores rely heavily on swelling strings, but most of them use unusual instruments and harmonies that few film composers had tried before.
Specifically|Urban planner Rosa Lindqvist argues that a neighborhood's walkability depends less on how many shops it has than on how those shops are arranged.|she found that residents walked more when stores were clustered along a few connected streets rather than scattered across the area.
That said|The archive's digitized letters have made the writer's correspondence far easier to study.|the digital copies omit the notes and sketches the writer often added in the margins, so researchers still need to consult the originals.
Conversely|In many songbirds, young males learn their songs by imitating adult males.|in certain species of wren, young birds of both sexes learn songs, and females sometimes sing more complex songs than males.
Accordingly|The committee determined that the historic theater's original wooden seats could not be repaired without weakening the floor beneath them.|it recommended replacing them with replicas built on a new steel frame.
In sum|The manuscript's ink matches that used in the region around 1400, its paper bears a watermark from a local mill of the same period, and its handwriting resembles that of other documents from the era.|all the available evidence points to the manuscript being genuine.
Regardless|Scholars disagree about whether the ancient road was built for trade or for moving troops.|its construction clearly required enormous coordination across many communities.
By the same token|If a city's streets are designed mainly for cars, residents tend to drive even for short trips.|when streets are designed with wide sidewalks and protected bike lanes, residents are more likely to walk or bike.
In fact|The novelist was long assumed to have written in isolation, rarely sharing drafts with anyone.|recently discovered letters show that she regularly sent chapters to a circle of friends for detailed comments.
Nevertheless|Laboratory studies suggest that the compound can slow the growth of certain harmful bacteria.|researchers caution that it has not yet been tested in living animals, so its medical usefulness remains uncertain.
Thus|Earlier studies of the moth measured its wing color only in museum specimens, which fade over time. Entomologist Hae-won Kim instead photographed live moths in the field and found their wings to be far darker than expected.|previous descriptions of the species may have been based on faded samples.
Finally|The committee weighed the expense of restoring the old railway station against the cost of tearing it down, considered how much each option would disrupt traffic, and surveyed residents about the building's value.|it voted to preserve the station and convert it into a public market.
Instead|Many scholars have read the poet's repeated images of locked doors as expressions of personal isolation. Literary critic Amaru Quispe reads them differently.|he argues that the doors represent the economic barriers facing the poet's community.
Still|The tidal energy project has produced far less electricity than its engineers predicted.|the data it has gathered about ocean currents has proved valuable for designing future projects.
Hence|The fossil beds are exposed only at low tide and only during a few weeks in late summer.|paleontologists have been able to study them for just a fraction of each year.
In other words|The economist describes the town's economy as "anchored" by its hospital.|the hospital employs so many residents and attracts so many visitors that most local businesses depend on it.
Subsequently|In 1871, a fire destroyed most of the city's wooden buildings.|the city adopted strict codes requiring brick or stone construction downtown.
For instance|Some of the sculptor's works are designed to change as they age.|her outdoor copper pieces gradually turn green, a shift she considers part of the finished work.
However|Many linguists once considered whistled languages to be simple signal systems with limited vocabularies. Fieldwork in several mountain communities has challenged that view.|researchers have documented whistled speech that can express nearly anything the spoken language can.
As such|The bridge was designed by an engineer who later became famous, and it is one of the few surviving examples of her early work.|preservationists argue that it should be protected even though it no longer carries traffic.
Even so|The study's sample was small, including only forty participants from a single city.|its findings were striking enough that several larger studies have since been launched to test them.
Moreover|The new method for dating ancient wood is more precise than older techniques.|it requires only a tiny sample, so researchers can test artifacts without damaging them.
Likewise|Historian Rafael Osei argues that the region's early railroads were shaped as much by local politics as by geography.|he contends that the placement of its canals reflected the influence of powerful landowners more than the needs of trade.
Consequently|The sediment at the bottom of the lake has remained undisturbed for thousands of years, preserving pollen from plants that once grew nearby.|scientists can use the sediment to reconstruct how the surrounding vegetation changed over time.
That is|Ecologists describe the sea otter as a "keystone species."|its presence or absence has an outsized effect on the entire ecosystem, because otters keep populations of kelp-eating urchins in check.
In contrast|Earlier translations of the epic poem tried to preserve its strict rhythm, often at the cost of natural-sounding English.|the new translation prioritizes clear, conversational language and lets the rhythm shift where necessary.
Granted|The playwright's dialogue can seem unrealistic, with characters speaking in long, carefully balanced sentences.|this style is deliberate: it reflects the formal manner of speech common in the era the plays depict.
Therefore|Analysis of the pottery shards showed that their clay came from a riverbank more than two hundred miles away.|the people who lived at the site must have traded with communities far beyond their immediate region.
For example|The architect's buildings often respond to local climate in subtle ways.|her library in a desert town uses deep window recesses that block direct sunlight while still letting in light.
Indeed|The conductor has long argued that audiences are more open to new music than concert programmers assume.|attendance at her orchestra's contemporary music series has grown every year since it began.
Nevertheless|The manuscript's author has never been identified with certainty.|its distinctive spelling habits have allowed scholars to link it to several other documents, probably by the same writer.
In addition|The restored wetland filters pollutants from the water that flows through it.|it has become an important stopover for migrating shorebirds.
Instead|Most models of the region's climate have treated its forests as stable. Climate scientist Joon Park built a model in which the forests respond to changing rainfall.|his model predicts that the forests may shrink significantly over the next century.
As a result|The chemical coating repels water without blocking air, allowing fabric treated with it to stay dry while remaining breathable.|outdoor clothing makers have begun using it in jackets and tents.
In short|The film's script went through eleven drafts, its lead actor was replaced two weeks into shooting, and its budget doubled.|its production was anything but smooth.
Conversely|When the river's flow is high, the water carries enough sediment to rebuild the sandbars along its banks.|when the flow is low, the sandbars erode and shrink.
Accordingly|The survey found that most visitors to the national park arrive between noon and three in the afternoon.|the park service added extra shuttle buses during those hours.
Meanwhile|In the capital, officials debated the new trade law for months.|merchants in the port cities had already begun adapting their business to the expected changes.
Still|Scholars now know that the painting was completed by the artist's assistants, not by the artist himself.|it remains one of the most admired works in the museum's collection.
Similarly|Urban heat islands form when pavement and buildings absorb sunlight and release it as heat.|small "heat islands" can form in rural areas where large parking lots or rock quarries replace vegetation.
For instance|The author often borrows structures from other kinds of writing.|one of her novels is told entirely through recipes, each followed by a short story about the family member who created it.
`);
const TE3=L(`
However|Many people think sharks must keep swimming to breathe.|some sharks, such as the nurse shark, can rest on the ocean floor and still pump water over their gills.
For example|The class studied animals that live in extreme cold.|they learned how emperor penguins huddle together to stay warm.
As a result|The town added a traffic light at the busy intersection.|there have been far fewer accidents there.
Moreover|The tablet is lighter than most laptops.|its battery lasts longer on a single charge.
Then|The baker rolled the dough into a long rope.|he twisted it into a braid and brushed it with egg.
In contrast|Pine trees keep their needles all year.|birch trees drop their leaves every fall.
Therefore|The shelves were too high for younger students to reach.|the librarian moved the picture books to lower shelves.
For instance|Some fruits grow on vines.|grapes and kiwis both grow on climbing vines.
However|The storm caused heavy rain in the city.|the farms outside town received almost none.
In addition|The phone app tracks the user's daily steps.|it reminds users to drink water throughout the day.
Consequently|The art supply store was out of blue paint.|Jamal mixed his own blue from paints he already had.
Afterward|The class visited the aquarium in the morning.|they ate lunch on the pier overlooking the harbor.
Similarly|Kangaroos carry their young in a pouch.|koalas carry their babies in pouches until they are old enough to ride on their mothers' backs.
Thus|The bakery sold out of bread by noon every day.|the owners hired another baker to start earlier in the morning.
For example|Some instruments make sound when players blow air through them.|the flute and the trumpet are both played this way.
Instead|Sofia didn't watch the game on television.|she listened to it on the radio while she cooked.
However|The new tablet is powerful.|it costs nearly twice as much as the older model.
As a result|Lucas studied the rules of chess every night.|he won his first tournament by the end of the year.
In addition|The aquarium has a shark tunnel.|it has a touch pool where visitors can feel sea stars.
Later|At first, Mei was nervous about joining the choir.|she became one of its most enthusiastic members.
For instance|Several vegetables grow underground.|carrots and potatoes are both root vegetables.
Therefore|The hiking trail was covered in mud after the rain.|Dev wore his waterproof boots.
In contrast|The city is loud and crowded.|the village where Ana grew up is quiet and peaceful.
Moreover|The museum has free admission on Sundays.|it offers free parking that day.
Consequently|The printer ran out of ink in the middle of the assignment.|Yara had to finish printing at the library.
For example|Some birds build very large nests.|bald eagles can build nests that weigh more than a ton.
However|The desert gets very little rain.|some plants there bloom brightly after a single storm.
Finally|The students wrote a first draft of their poems and traded them with partners for feedback.|they revised their poems and read them aloud to the class.
In addition|The soccer league has teams for younger children.|it has an adult league that plays on weekends.
Thus|The river was too deep to wade across.|the hikers walked upstream to find a bridge.
Similarly|Some people collect stamps from around the world.|others collect coins from different countries.
For instance|Some animals store food for the winter.|squirrels bury acorns in many different places.
However|Elephants are very large.|they can walk surprisingly quietly because of the soft pads on their feet.
As a result|The town opened a new swimming pool.|more children learned to swim that summer.
Moreover|The new school building has more classrooms.|it has a large auditorium for plays and concerts.
Therefore|Aaliyah wanted to see the sunrise from the mountain.|she began her hike before dawn.
In contrast|Some dogs need a lot of exercise each day.|other breeds are happy with a short daily walk.
For example|Many fruits are rich in vitamin C.|oranges and strawberries both contain large amounts of it.
Meanwhile|The parents set up the chairs for the school play.|the students practiced their lines backstage.
Consequently|The farm's chickens kept escaping through a hole in the fence.|the farmer repaired the fence and added a second gate.
However|Most mammals give birth to live young.|platypuses lay eggs.
In addition|Gardening can be relaxing.|it can provide fresh vegetables for the family table.
For instance|Several planets have rings.|Saturn's rings are the largest and brightest in the solar system.
Thus|The bus was full when it reached Leo's stop.|he had to wait twenty minutes for the next one.
Afterward|The class watched a film about volcanoes.|they built small models of volcanoes using clay.
Similarly|The school's robotics team won a regional award.|the chess club placed first in its state tournament.
However|The old computer still works.|it takes several minutes to open even simple programs.
As a result|The family installed a rain barrel under the gutter.|they now use rainwater to water their garden.
For example|Some insects make their own light.|fireflies glow to attract mates.
Therefore|The concert was sold out.|Yusuf watched a live stream of it at home.
In addition|The bakery sells many kinds of bread.|it sells cakes and pies for special occasions.
In contrast|The Sahara Desert is mostly sand and rock.|the Amazon is covered by dense rain forest.
Moreover|Learning to cook is a useful skill.|it can be a fun activity to share with friends.
Consequently|Zara forgot her umbrella at home.|she got soaked walking to school in the rain.
For instance|Some animals live for a very long time.|certain tortoises can live more than one hundred years.
However|The ice skating rink is usually crowded.|on weekday mornings it is nearly empty.
Then|First, Isaac washed the car with soapy water.|he rinsed it off with the hose.
Thus|The classroom's heater wasn't working.|students wore their jackets during the lesson.
In addition|The trip to the coast includes a boat ride.|it includes a visit to an old lighthouse.
For example|Many cultures celebrate the new year with special foods.|some families eat round fruits to represent good fortune.
However|Cheetahs are the fastest land animals.|they can run at top speed for only short distances.
As a result|The store started a recycling program for plastic bags.|fewer bags were thrown away in the neighborhood.
Similarly|Ants work together to carry food back to their nests.|bees cooperate to build and protect their hives.
Therefore|The library's computers were all being used.|Nia brought her own laptop to work on her project.
In contrast|Winter in the north is long and snowy.|winter in the south is short and mild.
`);
const TM2=L(`
However|Pianist Keiko Arai is best known for performing works by European composers of the 1800s.|her newest album features only pieces written in the last ten years by composers from Japan and Brazil.
For example|Some cities have found new uses for empty rooftops.|in one city, a group of residents turned the roof of a parking garage into a vegetable farm.
As a result|Researchers added a thin layer of wax to the surface of harvested apples.|the fruit stayed fresh for several weeks longer than untreated apples.
Moreover|The new hiking guide describes the region's trails in detail.|it includes notes on the plants and animals that hikers are likely to see along each route.
In contrast|Most moths are active at night and are drawn to bright lights.|the hummingbird hawk-moth feeds during the day, hovering in front of flowers like a small bird.
Therefore|Analysis of the ship's logbooks showed that it had traveled much farther south than historians had believed.|the ship's route had to be redrawn on maps of the voyage.
Later|Potter Yuki Tanaka learned her craft by copying the bowls her grandmother made.|she developed her own glazes, which are now admired for their unusual blue-green color.
For instance|The author's stories often take place in unusual settings.|one story is set entirely inside an elevator stuck between floors.
Nevertheless|The team's first attempt to grow coral in a laboratory tank failed when the water became too warm.|the researchers continued the project and succeeded on their third attempt.
Similarly|Engineers studied how owls fly silently to design quieter fans.|designers have copied the shape of kingfishers' beaks to reduce the noise of high-speed trains.
Consequently|The cave's air stays at about the same temperature all year.|early settlers in the area used it to store food.
In addition|The program trains volunteers to count birds in their backyards.|it shares the volunteers' data with scientists who study bird populations.
Instead|The city didn't widen the highway to reduce traffic. Officials took a different approach.|they expanded bus service and added lanes for bicycles.
Thus|Each of the ancient tablets contains records of grain stored in a temple. Some tablets list amounts for several years in a row.|historians can use them to estimate how harvests changed over time.
In fact|The poet's work is often described as difficult to understand.|many of her poems use simple language to describe everyday experiences.
Afterward|The researchers fitted twenty sea turtles with small tracking devices.|they followed the turtles' movements across the ocean for two years.
However|The mayor promised that the new stadium would bring jobs to the city.|most of the jobs it created were temporary positions during construction.
For example|Certain trees communicate through networks of fungi in the soil.|some older trees send nutrients to young seedlings growing in their shade.
As such|The river forms the border between the two counties.|both counties share responsibility for maintaining its bridges.
Meanwhile|In the north of the country, the new railway was nearly complete.|in the south, engineers were still surveying the route through the mountains.
Additionally|The new library branch has a large collection of books in Spanish and Vietnamese.|it offers free classes for adults learning English.
Therefore|The study found that the bacteria could survive only in water warmer than 25°C.|it is unlikely to spread to the colder lakes farther north.
In contrast|Most of the artist's early paintings are small and dark, showing quiet interiors.|her later works are enormous canvases filled with bright outdoor scenes.
For instance|Several animals are able to see ultraviolet light.|reindeer can detect ultraviolet light reflected by lichen, one of their main foods, against the snow.
Still|The school's new schedule gives students a longer lunch break.|many students say they want even more time between classes.
Eventually|At first, the inventor's kitchen mixer was considered a luxury.|as more homes got electricity, the mixer became a common household appliance.
Likewise|Some authors base their characters on people they know well.|some actors prepare for roles by spending time with people who share their character's job.
Accordingly|The park's trails were being damaged by heavy foot traffic.|rangers closed several trails for the season to let the plants recover.
However|Scientists once believed that the deep ocean floor was nearly lifeless. Expeditions in the 1970s discovered communities of worms and crabs living around hot-water vents.|the deep sea is now known to support a wide variety of life.
For example|Several buildings in the city were designed to withstand earthquakes.|the new hospital rests on giant rubber pads that absorb the shaking of the ground.
As a result|The museum began offering evening hours on Thursdays.|many people who work during the day were able to visit for the first time.
Moreover|The new bus route connects the college to the train station.|it runs every ten minutes during rush hour.
In contrast|Traditional cameras required photographers to wait days to see their photos.|digital cameras let photographers view their images immediately.
Thus|The bird's feathers reflect ultraviolet light that humans cannot see.|other birds may see the bird as far more colorful than people do.
Specifically|The team designed the robot to help farmers harvest delicate crops.|it picks strawberries without bruising them, using soft, padded fingers.
Nevertheless|The ancient bridge has survived floods, earthquakes, and centuries of use.|engineers recommend that heavy trucks avoid crossing it.
Then|The chef roasted the peppers until their skins blackened.|she peeled them and blended them into a smooth sauce.
In addition|The apartment complex has a shared rooftop garden.|it offers a bike storage room on the ground floor.
For instance|Several musicians have used everyday objects as instruments.|one percussionist performs using only pots, pans, and wooden spoons.
However|Many people believe that cold weather causes colds.|colds are actually caused by viruses, which spread more easily when people gather indoors.
Consequently|The trail crosses a fragile meadow where rare wildflowers grow.|hikers are asked to stay on the wooden boardwalk.
Similarly|Birds that live on islands often lose the ability to fly over many generations.|some island insects have evolved to have smaller wings or no wings at all.
Therefore|The recording was made on a type of tape that breaks down over time.|archivists copied it to a digital file before it could be lost.
In contrast|Many novels follow a single main character from beginning to end.|Ama Boateng's new novel shifts between the perspectives of eight different characters.
For example|Some birds use the sun to navigate during migration.|starlings appear to adjust their flight paths based on the sun's position in the sky.
Moreover|The new kitchen appliances use less electricity than the old ones.|they are quieter.
Finally|The committee reviewed more than two hundred designs for the new city flag and chose five finalists.|residents voted on the finalists, and the winning design was raised over city hall.
However|Most rivers flow toward the ocean.|some rivers in desert regions flow into basins with no outlet and simply evaporate.
As a result|The school replaced its old windows with double-paned glass.|its heating costs dropped by nearly a third.
In addition|The museum's new exhibit displays clothing from the 1800s.|it includes a workshop where visitors can try sewing with historical tools.
Thus|Each species of firefly flashes in a unique pattern.|fireflies can recognize potential mates of their own species in the dark.
For instance|Some plants release chemicals that warn nearby plants of danger.|when caterpillars chew on tomato leaves, the plant releases a scent that prompts neighboring plants to produce bitter chemicals.
Instead|The author didn't publish her first book with a large publisher.|she printed and sold copies herself at local bookstores.
In fact|The rare orchid was once thought to grow only on a single mountain.|botanists have since found it in more than a dozen locations across the region.
Consequently|The glacier melted rapidly during the unusually warm summer.|the river below it rose to its highest level in years.
However|The painting was long thought to be a copy.|new analysis of its brushstrokes suggests that it is an original work by the artist.
For example|Some animals change their behavior when the weather changes.|cows are said to lie down before it rains, though scientists have found little evidence to support this idea.
Similarly|The city's first subway line was built underground to avoid crowded streets.|its first trolley lines were raised above the streets on steel frames.
Therefore|The wool from the region's sheep is unusually soft and warm.|it is prized by knitters around the world.
Meanwhile|The engineers finished the bridge's steel frame in the spring.|the painters waited for dry weather to begin coating it.
In contrast|Some languages have dozens of words for different kinds of snow.|others have only one.
Moreover|The nature center offers free guided walks.|it lends binoculars to visitors who want to watch birds.
As a result|The bakery started selling smaller portions of its pastries.|customers began buying a wider variety of items.
Nevertheless|The weather was cold and rainy on the day of the race.|more than three thousand runners showed up to compete.
`);
const TH2=L(`
Indeed|Historian Leah Moreno has argued that the small port town played a larger role in regional trade than its size suggests.|shipping records show that more cargo passed through its docks in the 1790s than through those of the much larger capital.
Nevertheless|The new battery design stores more energy than conventional batteries of the same size.|its materials are expensive, and manufacturers have yet to find a way to produce it cheaply at scale.
By contrast|Many studies of animal intelligence focus on problem-solving tasks, such as opening a latched box.|zoologist Tomas Reyes studies intelligence by observing how animals adjust their behavior in the wild when conditions change.
Accordingly|Researchers found that the ancient settlement's wells were dug deeper over time, suggesting that the water table was falling.|they proposed that a long drought may have contributed to the settlement's decline.
Granted|The documentary simplifies some of the scientific debates it covers.|it presents the core ideas accurately and has introduced many viewers to the field.
In other words|The author calls her novel "a mosaic."|it is made up of many short, separate stories that together form a complete picture of the town.
Thus|Measurements showed that the bridge's steel cables had stretched slightly more than engineers had predicted.|the bridge was closed so the cables could be inspected for damage.
Still|The archaeological team has found no written records at the site.|the carefully planned layout of its streets suggests that its builders followed a shared plan.
For instance|The sculptor frequently uses materials that most artists would discard.|her best-known work is built from hundreds of broken umbrellas collected after storms.
Likewise|The economist argues that low rents helped small businesses thrive in the city's old industrial district.|she contends that inexpensive housing there allowed artists to settle in the area and work without taking second jobs.
Finally|The research team tested the soil, surveyed the local farmers, and compared crop yields from several decades.|they concluded that the farms' declining harvests were caused by nutrient loss rather than by changes in rainfall.
In contrast|Earlier biographies of the inventor portrayed him as a solitary genius. A new biography draws on his laboratory notebooks and letters.|it shows that he relied heavily on a team of assistants who contributed many of his most important ideas.
Consequently|The glacier's ice preserves tiny bubbles of air trapped when the snow first fell thousands of years ago.|scientists can analyze the ice to learn what Earth's atmosphere was like in the distant past.
That said|The museum's collection of ancient coins is among the largest in the world.|many of the coins have not yet been catalogued, and researchers have studied only a fraction of them.
Moreover|The new teaching method helped students learn vocabulary more quickly.|students who used it remembered more words six months later.
Specifically|Marine biologist Nia Okoro has studied how coral reefs recover after storms.|she measures how quickly different coral species regrow on damaged sections of reef.
Instead|Many historians have treated the 1850s as a quiet period in the city's history. Historian Samuel Brandt disagrees.|he argues that this decade saw dramatic changes in the city's population and economy.
As such|The composer's notebooks contain many sketches of pieces she never completed.|they offer scholars a rare look at how her musical ideas developed.
Even so|The plant is native to dry, rocky hillsides and rarely grows in cultivated gardens.|a few dedicated gardeners have managed to grow it by carefully mimicking its natural soil.
In fact|The ancient observatory was once thought to be a simple religious monument.|its stones align precisely with the rising sun on the longest and shortest days of the year.
Regardless|Economists disagree about whether the new tax will raise as much money as its supporters claim.|the tax is likely to change how businesses in the region spend their profits.
Hence|The desert's sandy soil holds very little water after rain falls.|its plants tend to have long roots that reach deep underground.
For example|The filmmaker is known for using real locations rather than sets.|she filmed her latest movie in a working factory, with its employees appearing in the background of many scenes.
Subsequently|The first edition of the dictionary was published in 1828.|it was revised many times, with each edition adding thousands of new words.
Conversely|Some fish species produce more offspring when water temperatures rise.|others produce fewer, because warmer water holds less oxygen.
In sum|The novel's plot is fast-moving, its characters are vividly drawn, and its descriptions of the city are precise and evocative.|it is one of the most accomplished debut novels of the decade.
Nevertheless|The museum's oldest map contains several obvious errors, such as a river flowing in the wrong direction.|it remains valuable because it records the names of villages that appear on no other map.
Therefore|The species of bat feeds almost entirely on the nectar of a single desert cactus.|conservation efforts for the bat must also protect the cactus.
Similarly|Sociologist Amina Farouk found that people who volunteer regularly report higher levels of happiness.|psychologist Victor Lin found that people who frequently help strangers report feeling more satisfied with their lives.
However|Many scientists assumed that the bird species learned its migration route from older birds. Recent experiments with young birds raised in isolation suggest otherwise.|the birds appear to inherit a basic sense of direction.
`);
const TM3=L(`
However|The desert tortoise can survive for a year or more without drinking water.|it drinks large amounts when it rains, storing the water in its bladder.
For example|Some modern buildings are designed to produce as much energy as they use.|one office building in the city generates all of its electricity from solar panels on its roof and walls.
As a result|The fishing village built a breakwater to protect its harbor from storms.|boats can now stay in the harbor safely even during heavy winter weather.
Moreover|The nonprofit's reading program gives free books to young children.|it trains parents to read aloud in ways that build their children's vocabulary.
In contrast|Most bird species build new nests each breeding season.|some eagles return to the same nest year after year, adding new material each time.
Therefore|The company's customers often complained that its instructions were hard to follow.|it hired a team of writers to revise them.
Later|Jazz was first performed mainly in small clubs and dance halls.|it was played in concert halls and taught in music schools.
For instance|Some animals play, even as adults.|adult ravens have been seen sliding down snowy roofs repeatedly, apparently for fun.
Nevertheless|The ancient ship sank more than two thousand years ago.|much of its cargo, including jars of olive oil, has survived on the sea floor.
Similarly|Ants leave chemical trails to guide other ants to food.|some caterpillars lay down silk trails that help them find their way back to their nests.
Consequently|The valley lies in the shadow of tall mountains that block most storms.|it receives far less rain than the coast just fifty miles away.
In addition|The online course teaches the basics of computer programming.|it connects students with mentors who review their projects.
Instead|The students didn't write a traditional research paper about the river. They chose another format.|they created a website with maps, photos, and interviews with people who live along its banks.
Thus|The artist mixed crushed seashells into her paint.|her paintings shimmer when light strikes them from different angles.
In fact|The town's annual festival began as a small gathering of local farmers.|it now attracts visitors from across the country.
Afterward|The volunteers measured the height and width of each tree in the park.|they entered the measurements into a database that tracks the trees' growth.
However|Early scientists classified bats as birds because both can fly.|bats are mammals, with fur and the ability to nurse their young.
For example|Some musicians compose pieces inspired by nature.|one composer wrote a symphony based on recordings of whale songs.
As such|The building was the first in the city to be constructed with a steel frame.|it is considered an important landmark in the history of American architecture.
Meanwhile|The farmers in the valley harvested their wheat in late summer.|the orchard growers on the hillsides were just beginning to pick their apples.
Additionally|The new electric buses produce no exhaust.|they are much quieter than diesel buses.
Therefore|The museum learned that many visitors were unable to read the small labels next to the paintings.|it printed larger labels and added an audio guide.
In contrast|Most frogs have smooth, moist skin.|toads typically have dry, bumpy skin.
For instance|Several foods contain natural dyes.|beets can be used to color fabric a deep pink.
Still|The team's new design reduced the weight of the bicycle frame by a third.|riders reported that it felt less stable at high speeds.
Eventually|The family's small bakery was known only in its neighborhood.|its bread became popular throughout the city after a newspaper review.
Likewise|Many ancient cities were built near rivers so that residents could access fresh water.|many early trading posts were located along coastlines to allow easy access by ship.
Accordingly|The survey showed that most residents wanted more places to sit in the downtown area.|the city installed dozens of new benches along its main streets.
However|The mineral looks like gold.|it is worth far less and is sometimes called "fool's gold."
For example|Some birds work together to hunt.|Harris's hawks hunt in groups, taking turns chasing prey.
As a result|The school added a daily reading period.|students' reading scores improved by the end of the year.
Moreover|The wool sweater is warm.|it resists odors, so it doesn't need to be washed often.
In contrast|The company's first smartphone had only a few basic apps.|its latest model can run thousands of applications.
Thus|The road up the mountain is steep and narrow.|only small vehicles are allowed to use it.
Specifically|The researchers studied how noise affects songbirds in cities.|they recorded the songs of sparrows living near busy roads and in quiet parks.
Nevertheless|The cookbook's recipes take a long time to prepare.|readers say the results are well worth the effort.
Then|The students drew a plan of the garden on graph paper.|they marked the spots where each type of vegetable would be planted.
In addition|The new park has trails for walking and biking.|it includes a dog park and a community garden.
For instance|Several cities have built parks on top of highways.|one city covered a section of freeway with a park that includes lawns and a playground.
However|Many people think that chameleons change color mainly to blend into their surroundings.|they change color mostly to regulate their body temperature and to communicate.
Consequently|The orchard's trees were damaged by a late frost.|that year's apple harvest was the smallest in decades.
Similarly|Some musicians perform their music in public spaces to reach new audiences.|some poets read their work aloud on city buses and trains.
Therefore|The ice on the pond was strong enough to hold several people.|the town opened it for skating.
In contrast|Some animals hibernate through the winter.|others remain active and search for food in the snow.
For example|Some architects reuse materials from old buildings.|one architect built a library using bricks salvaged from a demolished factory.
Moreover|The bike-share program is inexpensive.|it lets riders pick up and drop off bikes at dozens of stations around the city.
As a result|The farmers planted cover crops in the winter.|the soil was richer and held more water in the spring.
Nevertheless|The ancient city's walls were damaged by centuries of wind and rain.|many sections still stand more than twenty feet tall.
In fact|The author's first novel was rejected by several publishers.|it went on to win a major literary award.
Afterward|The engineers tested the new bridge by driving heavily loaded trucks across it.|they measured how much the bridge bent under the weight.
However|The old train station no longer serves passengers.|it is still used as a museum of railroad history.
For instance|Several animals are known to use the stars to navigate.|some dung beetles use the Milky Way to move in a straight line at night.
Thus|The new medicine must be kept cold.|it is difficult to deliver to remote areas without refrigeration.
In addition|The music school teaches piano and violin.|it offers lessons in traditional instruments from around the world.
Instead|The author didn't describe the city directly. She took an indirect approach.|she described it through the eyes of a dog exploring its streets.
Consequently|The museum's air conditioning broke down during a heat wave.|the staff moved delicate paintings to a cooler storage room.
`);
const TH3=L(`
Nevertheless|Some historians have questioned whether the letters were written by the general himself, noting that the handwriting differs from that of his earlier correspondence.|most scholars accept the letters as authentic, because their details match events that only the general could have known about.
Conversely|In most animal species, larger individuals tend to win contests over territory.|in some species of fiddler crab, smaller males frequently defeat larger rivals by using quicker, more aggressive tactics.
Accordingly|Archival research showed that the building's original windows were much taller than those installed in the 1950s.|the restoration team decided to enlarge the window openings to their original size.
In other words|The biologist describes the plant's relationship with ants as "mutualistic."|both the plant and the ants benefit: the plant provides food and shelter, and the ants defend the plant from plant-eating insects.
Granted|The novel's ending leaves several major questions unanswered.|this choice seems deliberate, since the book repeatedly suggests that some mysteries cannot be solved.
Hence|The mountain's eastern slope receives much more rainfall than its western slope.|the forests on the two sides differ dramatically in the types of trees that grow there.
Still|The new vaccine's development was remarkably fast, taking less than two years.|researchers emphasize that it built on decades of earlier work on similar vaccines.
For instance|The poet often plays with the layout of words on the page.|in one poem, the lines are arranged in the shape of a spiral staircase.
Thus|Studies have found that the pigment in the ancient wall paintings contains a mineral found only in a quarry forty miles away.|the artists who made them likely traveled or traded to obtain their materials.
Specifically|The engineer's new design improves the efficiency of wind turbines.|its curved blades capture more energy from gusty, changing winds than traditional straight blades do.
Even so|The team's model of the ancient climate fits most of the available data.|a few measurements from the northernmost sites remain difficult to explain.
Finally|The committee spent months reviewing the proposal, held several public hearings, and commissioned an independent study of its costs.|it approved the plan with only minor changes.
That is|Botanists classify the plant as an "epiphyte."|it grows on the surfaces of other plants, such as tree trunks, rather than rooting in the soil.
In contrast|Earlier studies of the bird's song focused only on males, whose songs are loud and complex.|ornithologist Amara Diallo recorded females, discovering that their quieter songs are just as varied.
Therefore|Researchers discovered that the ancient beads were made from a type of glass produced only in a distant region.|the beads provide evidence of long-distance trade networks.
Likewise|The historian argues that the city's early newspapers shaped how residents understood local politics.|she suggests that its public lectures helped spread new scientific ideas among ordinary citizens.
Moreover|The restored forest stores large amounts of carbon.|its dense canopy shelters several bird species that had disappeared from the area.
Nevertheless|The ancient text was copied by hand many times over the centuries, and copyists sometimes introduced errors.|by comparing dozens of surviving copies, scholars have been able to reconstruct the original wording with confidence.
Indeed|Linguist Camila Santos has argued that children learn grammar partly by listening to the rhythm of speech.|her experiments show that infants can distinguish between languages with different rhythms before they understand any words.
Consequently|The river's dams trap sediment that would otherwise flow downstream to the coast.|the beaches at the river's mouth have been gradually shrinking.
For example|Some architects design buildings that change over the course of a day.|one museum's roof has panels that open and close to follow the sun.
Instead|Many critics have read the artist's paintings of empty rooms as expressions of loneliness. Art historian Noor Haddad offers another interpretation.|she argues that the paintings celebrate the calm of quiet, private spaces.
As such|The island is home to many species found nowhere else on Earth.|it is a high priority for conservation organizations.
In sum|The film's cinematography is stunning, its score is haunting, and its performances are subtle and moving.|it is a remarkable achievement for a first-time director.
Meanwhile|In the 1930s, the region's cities grew rapidly as factories expanded.|its rural areas lost population as many farmers moved to the cities in search of work.
Regardless|Researchers debate the exact purpose of the ancient stone circles.|their precise alignment shows that their builders had detailed knowledge of the sun's movements.
By the same token|Because the volcano's eruptions are preceded by small earthquakes, scientists monitor seismic activity to predict them.|because the gases the volcano releases change before an eruption, researchers also sample its emissions regularly.
Subsequently|The species was first described by scientists in 1902 from a single specimen.|it went unseen for nearly a century before being rediscovered in 1998.
However|Many economists believed that raising the minimum wage would lead businesses to hire fewer workers. A study of several neighboring towns found little evidence of such an effect.|the relationship between wages and employment may be more complex than once thought.
In fact|The composer is often described as a traditionalist who rejected the experimental music of his time.|several of his early works use unusual scales and rhythms that were considered radical when they first premiered.
As a result|The new method allows doctors to detect the disease from a single drop of blood.|patients in remote areas can be tested without traveling to a hospital.
Still|The painting has been restored several times, and parts of it have been repainted.|its overall composition remains faithful to the artist's original design.
For instance|The author's work often blurs the line between fiction and history.|one of his novels includes real newspaper articles alongside invented diary entries.
Therefore|The samples taken from the lake's deepest layers contain pollen from plants that no longer grow in the region.|the local climate must once have been considerably warmer and wetter.
Conversely|Some species of tree grow faster in crowded forests, competing to reach the sunlight.|others grow more slowly in crowded conditions and thrive only in open spaces.
`);
const TM4=L(`
However|Many people assume that all deserts are hot.|Antarctica is considered a desert because it receives so little precipitation.
For example|Some cities use goats to clear overgrown land.|one city rents a herd of goats each summer to eat weeds on steep hillsides.
As a result|The town passed a law requiring shops to charge for plastic bags.|the number of bags found in local streams dropped sharply.
Moreover|The new stadium seats thousands more fans than the old one.|it was built with recycled materials.
In contrast|Some fish live in fresh water their entire lives.|salmon hatch in rivers, migrate to the ocean, and later return to rivers to spawn.
Therefore|The researchers noticed that the plant bloomed only after forest fires.|they concluded that heat or smoke might trigger its flowering.
Later|The writer published her first stories in a small local magazine.|her work appeared in major national publications.
For instance|Some birds decorate their nests.|bowerbirds arrange colorful objects such as berries and shells around their nesting sites.
Nevertheless|The recipe has been passed down in the family for generations.|each cook has added small changes of their own.
Similarly|Some trees shed their bark to get rid of insects.|some snakes shed their skin, which removes parasites along with it.
Consequently|The city's sidewalks were too narrow for wheelchairs.|it began widening them in the busiest neighborhoods.
In addition|The hotel was built using traditional building techniques.|it uses solar power for all of its electricity.
Instead|The inventor didn't try to make the new engine more powerful. He focused on another goal.|he worked to make it use less fuel.
Thus|The old photographs were stored in acid-free boxes.|they are still in excellent condition after more than a century.
In fact|The tiny island has only a few hundred residents.|it has produced several of the country's best-known writers.
Afterward|The students visited a recycling plant to see how plastic is sorted.|they designed posters encouraging their classmates to recycle.
However|The new phone was marketed as waterproof.|many customers reported that their phones stopped working after getting wet.
For example|Some sculptures are designed to be touched.|one park features bronze animals that children are encouraged to climb on.
As such|The forest is one of the last remaining habitats for the rare owl.|it is protected by state law.
Meanwhile|The scientists in the lab analyzed the water samples.|their colleagues in the field continued to collect new ones.
Additionally|The bakery uses only locally grown wheat.|it sells its day-old bread at half price.
Therefore|The company's trucks were often stuck in traffic downtown.|it began making deliveries at night.
In contrast|Most spiders have eight eyes.|some cave-dwelling spiders have no eyes at all.
For instance|Several countries have built hospitals that run entirely on renewable energy.|one hospital uses a combination of solar panels and wind turbines.
Still|The team's solar car was slower than its competitors on the first day of the race.|it finished second overall thanks to its reliability.
Eventually|The small coffee shop at first served only a few regular customers.|it expanded into a chain with locations in several cities.
Likewise|The old mill was converted into apartments.|the nearby warehouse became a community arts center.
Accordingly|The zoo discovered that its elephants were more active when given puzzles to solve.|it began hiding their food inside boxes and logs.
However|The soup looked simple.|its flavor came from more than twenty different spices.
For example|Some vehicles can travel on both land and water.|amphibious buses give tours of cities that are built along rivers.
As a result|The company began offering flexible work hours.|employee satisfaction increased.
Moreover|The museum's new wing doubled its exhibition space.|it added a café with views of the river.
In contrast|The author's early novels are set in large cities.|her recent books take place in small farming towns.
Thus|The volcano's ash made the surrounding soil very fertile.|farmers have grown crops on its slopes for centuries.
Specifically|The study examined how sleep affects memory.|it measured how well participants recalled a list of words after a full night's sleep compared with a sleepless night.
Nevertheless|The storm damaged several buildings downtown.|the annual parade went ahead as planned.
Then|The gardener removed the dead leaves from the rose bushes.|she trimmed each bush back to encourage new growth.
In addition|The program provides free meals to students during the summer.|it offers art and sports activities at the same locations.
For instance|Some foods were once considered luxuries.|pineapples were so rare in eighteenth-century Europe that people sometimes rented them to display at parties.
However|Most hummingbirds live in warm climates.|the rufous hummingbird migrates as far north as Alaska each summer.
Consequently|Years of heavy rainfall eroded the hillside.|the road along its base had to be moved.
Similarly|The company recycles the plastic from its old products.|it reuses the metal parts from returned devices.
Therefore|The puzzle was missing several pieces.|the children decided to make their own to fill the gaps.
In contrast|Some paintings take years to complete.|others are finished in a single afternoon.
For example|Some animals use tools to build shelters.|certain octopuses carry coconut shells to use as portable hiding places.
Moreover|The new trail connects two state parks.|it offers views of the valley from several lookout points.
`);
const TH4=L(`
Granted|The study relied on participants' own reports of how much they exercised, which are not always accurate.|its findings closely match those of earlier studies that measured exercise with tracking devices.
Accordingly|Recent analysis showed that the museum's oldest totem pole was carved from a species of cedar that grows only near the coast.|curators revised its label to note that it was likely made in a coastal village rather than inland.
In other words|The author describes her style as "cinematic."|she writes scenes that are highly visual, often shifting perspective the way a film camera would.
Conversely|When interest rates rise, people tend to borrow less money.|when rates fall, borrowing usually increases.
Hence|The cave's entrance faces east.|sunlight reaches its interior only in the early morning.
Still|The new translation corrects several errors in earlier versions of the ancient text.|some scholars argue that it loses the poetic quality of the original.
Specifically|The linguist studies how new words enter everyday speech.|she tracks how slang terms spread from social media to newspapers.
Thus|Chemical tests showed that the ancient pottery once held honey and wine.|the pots were likely used in feasts or ceremonies.
That said|The city's new transit system has reduced traffic downtown.|residents of outlying neighborhoods say they still have few options for getting to work.
Regardless|Critics have debated whether the painter's abstract works are meant to depict real landscapes.|their bold colors and dynamic shapes have made them popular with collectors.
Indeed|Engineer Ravi Menon has argued that simple technologies can solve complex problems.|his clay refrigerator, which keeps food cool using only evaporation, has been adopted by thousands of households.
Instead|Most accounts of the expedition focus on its leader's decisions. Historian Lena Okafor's study takes a different approach.|she examines the expedition through the diaries of the local guides who accompanied it.
Nevertheless|The new building's design was controversial when it was first revealed.|it has since become one of the city's most popular landmarks.
Finally|The investigators reviewed the ship's records, interviewed surviving crew members, and examined the wreck itself.|they concluded that a faulty engine part, not the storm, caused the ship to sink.
By contrast|Earlier studies measured air pollution using a few fixed monitoring stations.|the new study used hundreds of small, inexpensive sensors spread across the city.
Moreover|The vaccine is highly effective at preventing illness.|it remains stable at room temperature, making it easier to distribute in remote areas.
Consequently|The rare mineral forms only under extremely high pressure deep within the Earth.|its presence in a rock sample suggests the rock was once buried far below the surface.
Subsequently|The first public library in the town opened in 1890 with just a few hundred books.|donations from residents expanded the collection to more than ten thousand volumes.
In fact|The composer's most famous piece was initially rejected by orchestras as too difficult to perform.|it is now one of the most frequently performed works in the repertoire.
As such|The manuscript is the only surviving copy of the poem.|scholars handle it with extreme care and study it mainly through high-resolution photographs.
Even so|The ancient temple has been partially destroyed by earthquakes over the centuries.|enough of its structure remains for archaeologists to determine its original layout.
For example|Some chefs use scientific techniques to create new dishes.|one chef uses liquid nitrogen to freeze ingredients instantly, creating unusual textures.
Likewise|The sociologist found that neighborhoods with more public libraries had higher rates of civic participation.|she found that areas with more community centers had higher voter turnout.
Therefore|The satellite images showed that the ancient city's canals connected to the river at several points.|the canals likely served both for irrigation and for transportation.
In sum|The sculpture's materials are inexpensive, its construction is simple, and its design is playful.|it demonstrates that compelling art does not require costly resources.
Meanwhile|In the capital, political leaders negotiated the terms of the new treaty.|in the border towns, residents continued trading goods across the frontier as they always had.
However|Many astronomers assumed that the distant star was similar to the Sun. Observations with a powerful new telescope revealed otherwise.|the star is much younger and rotates far more rapidly.
Accordingly|The survey of local residents showed strong support for preserving the old theater.|the city council voted against demolishing it.
Granted|The historian's account of the trade route relies on a small number of surviving documents.|those documents are detailed and consistent with archaeological evidence from the region.
Hence|The desert's temperature can drop by forty degrees after sunset.|travelers who cross it on foot must carry warm clothing as well as water.
Conversely|Some bird species become more aggressive when food is scarce.|others become more cooperative, sharing information about where food can be found.
Thus|The ancient coins were found in several distant cities.|the empire that issued them must have had extensive trade connections.
`);
const TH5=L(`
Subsequently|The painting hung in a private home for more than a century without attracting much notice. In 1998, a visiting art historian recognized the artist's distinctive brushwork.|the painting was authenticated and acquired by a national museum.
That said|The new highway has shortened travel times between the two cities.|it has also divided several neighborhoods and increased noise for the residents who live along it.
Specifically|The nutritionist's research focuses on how cooking methods affect vegetables.|she measures how much vitamin C broccoli loses when it is boiled rather than steamed.
As such|The scroll is written in a script that only a handful of scholars can read.|its translation has taken more than a decade.
Nevertheless|Some early critics dismissed photography as a mechanical process rather than an art form.|several of them later took up photography themselves and exhibited their work in galleries.
Accordingly|Tests revealed that the river's water contained high levels of a fertilizer chemical.|the state limited how much fertilizer farms along the river could apply each season.
Consequently|The bird relies on a single species of insect for most of its diet, and that insect emerges earlier each spring as temperatures rise.|the bird's chicks increasingly hatch after the insects have already peaked, leaving them with less food.
Granted|The museum's new wing is much smaller than the original plans called for.|its carefully designed galleries make the most of the available space.
`);
const TE4=L(`
However|The cake looked delicious.|it was too sweet for most of the guests.
For example|Some animals use their tails to balance.|kangaroos use their strong tails to steady themselves when they stand.
As a result|The family adopted a second dog.|their first dog was less lonely during the day.
Moreover|The apartment is spacious.|it has a balcony with a view of the park.
Then|Ren packed his backpack with snacks and water.|he set off on the trail toward the waterfall.
In contrast|Cats usually like to be alone.|dogs often prefer to be around people.
Therefore|The ice cream was melting quickly in the sun.|Tia ate it before it could drip onto her shirt.
For instance|Some birds can't fly.|ostriches and emus are both flightless.
However|The soccer team practiced hard all season.|they lost their final game by a single goal.
In addition|The camp offers swimming lessons.|it teaches campers how to paddle a canoe.
Consequently|The road was icy.|the school bus drove very slowly.
Afterward|The kids built a snowman in the yard.|they went inside to drink hot cocoa.
Similarly|Some people enjoy running in the morning.|others like to bike before work.
Thus|The library was closing in ten minutes.|Theo quickly checked out his books.
`);
assign([['00221c00',1],['04ad68ca',1],['072666a3',1],['0c13dea9',1],['0d3ebdce',1],['0ee64efc',1],['0fd4df40',1],['16a18e88',1],['1996c104',1],['1b219d14',1],['1c36e3e1',1],['1ccfcea4',1],['1e655377',1],['20733eac',1],['20e4ff59',1],['290a5d77',1],['2a882e04',1],['2b5e0731',1],['2bda9edb',1],['2d1e37e0',1],['33a3c901',1],['34a5ba1c',1],['37957752',1],['37ec26e7',1],['3831f2d7',1],['4154a7a3',1],['420dea42',1],['42870a4e',1],['42d92dea',1],['47547d07',1],['47ab9648',1],['49ecf985',1],['4f2710ab',1],['56336696',1],['57bcd0d6',1],['5803befc',1],['5c58cec0',1],['6036ad0e',1],['6081831f',1],['64bcdf3d',1],['660d50dc',1],['6916c8e5',1],['6a5939c2',1],['7d56630a',1],['7f20374f',1],['827afb27',1],['87d8a2ff',1],['8814add6',1],['90117366',1],['911c7a87',1],['92fe0ed7',1],['97e2e364',1],['991e849a',1],['9c78f702',1],['9d4f331c',1],['9f7ac40d',1],['9fe7315b',1],['a064955f',1],['a204d618',1],['a6155e60',1],['a773f069',1],['ac8eb085',1],['b4123d99',1],['b5972710',1],['b5a399f1',1],['b6ebadf6',1],['b7571c0a',1],['bfab730e',1],['bfb4e85e',1],['c4f7f726',1],['c78620ba',1],['c7e85c0a',1],['d10e46a2',1],['d3725911',1],['db8fe023',1],['dd087f31',1],['de0bcf4f',1],['e0bd4f8a',1],['e1079609',1],['e129b1f4',1],['e268c452',1],['e965fd73',1],['f33f0892',1],['f735493e',1],['fc2bcc79',1],['fc5e83cc',1],['ff1a2e5e',1],['01c8c433',2],['0205e563',2],['080a7b51',2],['0839a4b9',2],['08be6347',2],['0a9b36f9',2],['0c0d50e1',2],['0d088ae0',2],['0f9ed134',2],['129089b5',2],['17e49403',2],['1a8126aa',2],['221ecf0f',2],['249508d9',2],['25361ec6',2],['273c2f12',2],['28c7a762',2],['29ae4d48',2],['2b5f4bdc',2],['2df7b582',2],['30438650',2],['326017ce',2],['335bbe3e',2],['35f02faf',2],['388b45aa',2],['39d1a519',2],['3fd0ab63',2],['4105f5ac',2],['42301836',2],['4703eafb',2],['4f37345e',2],['4fde4454',2],['52b31d7b',2],['5e93039f',2],['601b9d18',2],['60917233',2],['63c73b50',2],['63dfd2dc',2],['6d883838',2],['74028acf',2],['7c3f0145',2],['7dbcb7f4',2],['82ec9628',2],['855247c7',2],['8622320e',2],['8a1ad52b',2],['94c9788e',2],['9e34720b',2],['9e3a215b',2],['9f1a0d91',2],['a3bf0a9d',2],['a3dc0539',2],['a40c7aa3',2],['a819d8b6',2],['ab1f424a',2],['ad729337',2],['af89fa02',2],['b6d9068e',2],['b7c404d1',2],['b88dad9d',2],['b8eec031',2],['be44fea0',2],['c61fb134',2],['cf11282b',2],['d0038394',2],['d3898d32',2],['d54e16ee',2],['d9dad012',2],['ddb77846',2],['df8b135a',2],['e1b00a70',2],['e5cf8936',2],['e86b3f60',2],['ec3d7605',2],['eea351c4',2],['f07570bb',2],['f114cbf0',2],['f8c4591b',2],['fb56b593',2],['fd24f48f',2],['feb1e6da',2],['00e0170f',3],['11df9b99',3],['176edca6',3],['1872cd6d',3],['1c6e1d55',3],['1e31470f',3],['2b08f514',3],['2ba97187',3],['332e75bf',3],['3a715eca',3],['42e6cc83',3],['457556ec',3],['47e238be',3],['480ade7e',3],['4b7a84b0',3],['4d2736f0',3],['578ca79a',3],['6e0c60da',3],['70c19cf6',3],['7ce14583',3],['8112b7e3',3],['8e9677e6',3],['8fbf206d',3],['9502ec65',3],['974b5a8c',3],['9dc4e640',3],['a266d876',3],['a2bff07e',3],['a7a944ed',3],['a965c6ed',3],['ae888863',3],['b5ed1a8b',3],['c071eca2',3],['ca0042b9',3],['d3b7d7a3',3],['d9224ac1',3],['e225cf02',3],['e3edc138',3],['e6b1e12c',3],['ecb31049',3],['edf30612',3],['eeb02aec',3],['f5149550',3],['f5959727',3],['f5a00eff',3],['fc95a352',3]],{1:[...TE,...TE2,...TE3,...TE4],2:[...TM,...TM2,...TM3,...TM4],3:[...TH,...TH2,...TH3,...TH4,...TH5]},make);
})();
