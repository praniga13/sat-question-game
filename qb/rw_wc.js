/* Question-bank set: Words in Context (Craft and Structure).
   Three new questions for each source item, matched to its difficulty.
   B | passage with ______ | right word | wrong=meaning;wrong=meaning;wrong=meaning | what the context calls for
   M | passage with <u>word</u> | right meaning | other meaning;other meaning;other meaning | what the context calls for */
(()=>{const{W,add,assign}=RX;
const QB='Which choice completes the text with the most logical and precise word or phrase?';
const make=(src,l,line)=>{const f=line.split('|');const t=f[0];let q,ch,ex;
 if(t==='B'){const[,p,c,ds,why]=f;const D=ds.split(';').map(x=>x.split('='));if(D.length!==3)throw new Error(line);
  ch=[c,...D.map(d=>d[0])];ex=W(`${why}, so "${c}" is the most logical and precise choice.`,D.map(([w,g])=>`"${w}" means ${g}, which doesn't fit the context.`));
  add(src,'Craft and Structure',l,'Words in Context',p,QB,ch,ex)}
 else if(t==='M'){const[,p,c,ds,why]=f;const D=ds.split(';');if(D.length!==3)throw new Error(line);const w=(p.match(/<u>(.*?)<\/u>/)||[])[1];
  ch=[c,...D];ex=W(`${why}, so "${w}" most nearly means "${c}."`,D.map(d=>`"${d}" is another possible meaning of "${w}," but it doesn't fit this context.`));
  add(src,'Craft and Structure',l,'Words in Context',p,`As used in the text, what does the word "${w}" most nearly mean?`,ch,ex)}
 else throw new Error(t)};
const L=s=>s.trim().split('\n').map(t=>t.trim()).filter(Boolean);
const WE=L(`
B|Some reef fish live in waters that change temperature often, so they may ______ warming oceans more easily than species used to steady conditions.|adapt to|pay for=to buy with money;speak about=to talk on a topic;forget about=to stop remembering|The fish already handle changing temperatures, which suggests they can adjust to warming water
M|Goats can thrive on rocky hillsides where little grass grows. Farmers value these goats because they <u>tolerate</u> poor grazing that would weaken other animals.|endure|forgive;permit;welcome|The goats survive conditions that harm other livestock
B|The old bridge was too narrow for modern trucks, so the city decided to ______ it with a wider one.|replace|admire=to look at with approval;borrow=to take temporarily;describe=to tell about|The city wants a wider bridge instead of the narrow one
B|Many desert plants ______ water in their thick stems, which helps them survive long dry periods.|store|waste=to use carelessly;spill=to let flow out;sell=to exchange for money|The plants keep water for later use
M|After the storm, volunteers worked to <u>restore</u> the damaged park, replanting trees and repairing benches.|return to a good condition|give back to an owner;store for later use;make someone feel healthy again|The volunteers repair and replant the park
B|The student's science project was so ______ that the judges asked her to present it at the state fair.|impressive|unremarkable=not worth noticing;confusing=hard to understand;careless=done without care|The judges were pleased enough to choose it for a bigger event
B|Honeybees ______ information about food sources by performing a special dance inside the hive.|share|hide=to keep secret;lose=to no longer have;ignore=to pay no attention to|The dance passes information to other bees
M|The museum's new exhibit <u>features</u> paintings by artists from twelve countries.|includes as an important part|describes the facial appearance of;acts in a film;resembles in appearance|The exhibit shows these paintings
B|Because the trail was steep and rocky, the guide told hikers to move ______ and watch their footing.|carefully|loudly=with a lot of noise;angrily=with anger;carelessly=without care|Steep, rocky ground calls for caution
B|The chef's soup has a ______ flavor that comes from adding many spices and herbs.|rich|empty=containing nothing;quiet=making little noise;brief=short in time|Many spices and herbs create a full, strong taste
M|The coach asked the players to <u>draw</u> on their experience from last season when facing the tough opponent.|make use of|sketch a picture of;pull toward oneself;attract attention from|The players should use what they learned before
B|Scientists ______ the age of the ancient tree by counting the rings inside its trunk.|estimated|ignored=paid no attention to;decorated=made more attractive;borrowed=took temporarily|Counting rings lets scientists judge the tree's age
B|The puppy was so ______ that it ran circles around the yard for an hour without stopping.|energetic|sleepy=ready to sleep;exhausted=very tired;silent=making no sound|Running for an hour shows lots of energy
M|The town's library has a large <u>collection</u> of books about local history.|group of items gathered together|act of picking up payments that are owed;crowd of people;amount of money raised|The library has many such books
B|Because the ice on the lake was thin, park rangers ______ visitors not to walk on it.|warned|thanked=expressed gratitude to;invited=asked to come;paid=gave money to|Thin ice is dangerous, so the rangers cautioned people
B|The new phone is ______ enough to fit in a small pocket.|compact|heavy=weighing a lot;noisy=making loud sounds;ancient=very old|Fitting in a small pocket requires small size
M|The farmer's careful planning helped the orchard <u>yield</u> more apples than ever before.|produce|give way to traffic;surrender;stop resisting|The orchard grew more apples
B|The author's first novel was a ______ success, selling millions of copies around the world.|huge|tiny=very small;quiet=not loud;secret=hidden|Millions of copies means great success
B|To ______ the spread of the plant disease, the gardener removed all of the infected leaves.|prevent|encourage=to support;celebrate=to honor;measure=to find the size of|Removing infected leaves stops the disease
M|The volunteers will <u>sort</u> the donated clothing by size before giving it to families.|arrange into groups|kind or type;fix a problem;manage to get by somehow|The clothing is being organized by size
B|The bird's bright red feathers make it ______ even from far away.|visible|invisible=unable to be seen;silent=making no sound;unknown=not known|Bright colors are easy to see
B|Tall buildings can block sunlight, so the park's garden was ______ placed in an open area.|deliberately|accidentally=by chance;loudly=with noise;sadly=with sorrow|The garden was put there on purpose to get sun
M|The class project required students to <u>gather</u> information from at least three different sources.|collect|assume or conclude;increase in speed;bring people together in a crowd|Students must collect information
B|The recipe is ______: it has only four ingredients and takes ten minutes to make.|simple|complex=having many parts;expensive=costing a lot;strange=unusual|Four ingredients and ten minutes show ease
B|Because the museum's paintings are very old, the staff must ______ them carefully.|handle|ignore=to pay no attention to;paint=to cover with color;sell=to exchange for money|Old paintings must be touched and moved with care
M|The mayor <u>addressed</u> the crowd gathered in the town square.|spoke to|wrote the location on;dealt with a problem;dressed in clothing|The mayor gave a speech to the crowd
B|The hikers were ______ after the long climb, so they rested before heading back down.|exhausted|rested=refreshed;energetic=full of energy;bored=uninterested|A long climb makes people very tired
B|Sea turtles ______ to the beaches where they were born to lay their own eggs.|return|escape=to get away from;refuse=to say no;forget=to stop remembering|The turtles go back to their birth beaches
M|The company plans to <u>launch</u> its new product next spring.|introduce to the public|throw with force;send into space;push a boat off into the water|The company will make the product available
B|The twins look almost ______, but one has a small freckle above her lip.|identical|different=not alike;angry=upset;distant=far away|They look nearly the same except for one detail
B|Because the ferry runs only twice a day, travelers must plan their trips ______.|carefully|randomly=without a plan;quickly=fast;carelessly=without care|Limited service requires careful planning
M|The scientist hoped the experiment would <u>confirm</u> her idea about how the plants grow.|show to be true|formally admit to a religion;set an appointment;make stronger|She wants evidence that her idea is right
B|The old barn was in such ______ condition that the family decided to rebuild it.|poor|excellent=very good;new=recently made;famous=well known|The barn needed rebuilding because it was in bad shape
B|Owls have ______ hearing, which allows them to find mice hidden under snow.|sharp|dull=not sensitive;loud=making much noise;limited=restricted|Finding hidden mice requires very good hearing
M|The students will <u>present</u> their findings to the class on Friday.|show or explain|give as a gift;currently existing;be in attendance|Students will share what they found
B|The team's ______ effort helped them finish the project ahead of schedule.|combined|lazy=unwilling to work;individual=belonging to one person;late=after the expected time|Working together sped up the project
B|The author describes the forest in such ______ detail that readers feel as if they are walking through it.|vivid|vague=unclear;boring=dull;hidden=concealed|Detail that makes readers feel present must be clear and lively
M|The bakery's bread is known for its <u>crisp</u> crust and soft center.|firm and crunchy|cool and fresh;cool and refreshing;neat and tidy|The crust contrasts with the soft center
B|The river's current was so ______ that swimming across it was dangerous.|strong|gentle=soft;shallow=not deep;clear=easy to see through|Danger comes from a powerful current
B|The library ______ its hours during exam week so students had more time to study.|extended|shortened=made shorter;forgot=failed to remember;painted=covered with color|More time means the hours were made longer
M|The new law will <u>affect</u> every business in the city.|have an influence on|pretend to feel;move emotionally;display a particular emotion|The law will change how businesses operate
B|The squirrels were ______ gathering acorns to store for the winter.|busy|idle=not working;lost=unable to find one's way;afraid=scared|Gathering food for winter is active work
B|Because the recipe was written in a language she didn't read, Mia asked her grandmother to ______ it.|translate|bake=to cook in an oven;hide=to conceal;photocopy=to make a copy of|She needs the recipe put into a language she knows
M|The hikers stopped to <u>admire</u> the view from the top of the mountain.|look at with enjoyment|respect greatly as a person;wonder at with confusion;copy in style|They enjoyed looking at the view
B|The tiny hummingbird is ______ enough to hover in place while drinking nectar.|agile|clumsy=awkward;heavy=weighing a lot;sleepy=tired|Hovering requires quick, controlled movement
B|The city's oldest building has been ______ so that visitors can see what it looked like in 1850.|preserved|destroyed=ruined;hidden=concealed;sold=exchanged for money|Visitors can see its original appearance because it was kept in good condition
M|The student's essay made a <u>strong</u> argument for building a new park.|convincing|physically powerful;having an intense smell;not easily broken|The argument was persuasive
B|The storm caused ______ damage, knocking down trees and power lines across the county.|widespread|minor=small;unnoticeable=hard to notice;pleasant=enjoyable|Damage across the whole county is extensive
B|The class was ______ to learn that their field trip to the zoo had been canceled.|disappointed|delighted=very happy;enthusiastic=eager and excited;proud=pleased with an achievement|A canceled trip would make students feel let down
M|The orchestra will <u>perform</u> a new piece written by a local composer.|play for an audience|carry out a required task;function well;act in a play|The orchestra will play the music
B|Cats are ______ hunters, often waiting silently for a long time before pouncing.|patient|noisy=loud;careless=without care;forgetful=likely to forget|Waiting silently for a long time requires patience
B|The museum guide gave a ______ explanation of how the ancient tools were made, so everyone understood it.|clear|confusing=hard to understand;silent=without sound;secret=hidden|Everyone understood, so the explanation was easy to follow
M|The town council will <u>consider</u> the proposal at its next meeting.|think carefully about|believe to be;look at steadily for a while;show respect for|The council will think about the proposal
B|Earthworms ______ the soil by digging tunnels that let air and water reach plant roots.|improve|damage=harm;color=change the color of;contaminate=make dirty or harmful|Tunnels that help roots make the soil better
B|The new playground is ______ to children of all abilities, including those who use wheelchairs.|accessible|unknown=not known;expensive=costing a lot;unavailable=not able to be used|Children who use wheelchairs can use it
M|The coach's speech helped <u>lift</u> the team's spirits after the loss.|raise or improve|pick up physically;remove a rule;steal|The speech made the team feel better
B|Because the soup was too ______, Carlos added more water to it.|salty|cold=low in temperature;thin=watery;sweet=sugary|Adding water would dilute too much salt
B|The young scientist's ______ about insects led her to study them for hours.|curiosity|fear=feeling of being scared;anger=strong annoyance;indifference=lack of interest|Studying for hours shows strong interest
M|The workers had to <u>clear</u> the snow from the road before the buses could pass.|remove|make easy to understand;make transparent;prove innocent|The snow had to be taken away
B|The weather forecast was ______: it predicted sun, but it rained all day.|inaccurate|correct=right;trustworthy=reliable;brief=short|The prediction didn't match what happened
B|The farmer's market is ______ on weekends, with crowds filling every aisle.|busy|empty=having no people;closed=not open;silent=having no sound|Crowds in every aisle show it is full of people
M|The painter used a <u>light</u> touch, brushing the canvas very gently.|gentle|bright;not heavy in weight;pale in color|She brushed gently
B|The students ______ the plant every day to see how much it had grown.|measured|ignored=paid no attention to;decorated=made more attractive;sold=exchanged for money|Seeing how much it grew requires measuring
B|Some animals ______ in the winter, sleeping for weeks or months in dens.|hibernate|migrate=travel to another region;hunt=search for food;reproduce=have offspring|Sleeping for months in dens is hibernating
M|The family decided to <u>settle</u> in a small town near the mountains.|make a home|pay a bill;calm down;resolve an argument|The family chose to live there
B|The ______ of the old castle remain, though most of its walls fell long ago.|ruins|plans=designs;owners=people who own something;guards=people who protect|What remains of a fallen castle are its ruins
B|Dolphins are highly ______ animals, living and traveling in groups called pods.|social|lonely=alone and sad;quiet=making little sound;slow=not fast|Living in groups shows they are social
M|The author's new book <u>explores</u> the history of the town's first schools.|examines in detail|travels through an unfamiliar area;searches a place physically;investigates by touch|The book looks closely at the topic
B|The new bike lane has made riding to school much ______ for students.|safer|riskier=more dangerous;harder=more difficult;louder=noisier|A dedicated bike lane protects riders
B|The movie's ending was so ______ that the audience gasped in surprise.|unexpected|predictable=easy to guess;boring=dull;familiar=well known|Gasping in surprise shows the ending was a surprise
M|The students were asked to <u>support</u> their claims with evidence from the text.|back up|hold up from below;provide money for;cheer for|Claims need evidence to back them
B|Because the glass was ______, the delivery box was labeled "Handle with Care."|fragile|sturdy=strong;heavy=weighing a lot;expensive=costing a lot|"Handle with Care" suggests it breaks easily
B|The team worked ______ through the night to repair the damaged bridge before morning.|tirelessly|lazily=without effort;reluctantly=unwillingly;angrily=with anger|Working through the night shows great effort
M|The forecast calls for <u>scattered</u> showers throughout the afternoon.|occurring here and there|thrown carelessly;sent in different directions;confused and distracted|Showers will happen in different places, not everywhere
B|The library's rare books are kept in a ______ room to protect them from heat and humidity.|climate-controlled|brightly decorated=colorfully adorned;colorful=bright;noisy=loud|Protecting from heat and humidity requires controlled conditions
B|The child was ______ about the first day of school and couldn't sleep the night before.|excited|bored=uninterested;confident=sure of oneself;tired=sleepy|Being unable to sleep suggests eagerness
M|The museum will <u>display</u> the ancient coins in a new glass case.|show|express a feeling;reveal accidentally;advertise loudly|The coins will be shown to visitors
B|The garden ______ with butterflies during the summer, when its flowers are in full bloom.|buzzes|freezes=becomes ice;empties=becomes empty;sleeps=rests|Summer flowers attract many lively insects
B|The student's answer was ______, so the teacher asked her to explain it in more detail.|incomplete|exceptional=outstanding;long=extended;final=last|More detail was needed, so the answer was missing something
M|The explorer kept a <u>record</u> of each day's journey in her notebook.|written account|best performance ever;music disc;history of behavior|She wrote down each day's events
`);
const WE2=L(`
B|The bakery's cinnamon rolls are so ______ that people line up before the shop even opens.|popular|unpopular=disliked by many;forgettable=easy to forget;invisible=unable to be seen|Lines before opening show many people want them
M|The teacher asked the class to <u>review</u> their notes before the quiz.|look over again|write a critique of;inspect troops formally;reconsider a legal case|Students should go over their notes
B|The hikers carried extra water because the desert trail offered ______ shade.|little|plenty=a large amount;cool=pleasantly cold;colorful=bright|Extra water is needed where there is not much shade
B|Sunflowers ______ their heads to follow the sun as it moves across the sky.|turn|hide=to conceal;shrink=to become smaller;paint=to cover with color|Following the sun requires changing direction
M|The town's festival <u>draws</u> thousands of visitors every summer.|attracts|sketches with a pencil;pulls out a weapon;ends a game in a tie|The festival brings in visitors
B|The ______ puppy hid behind the couch whenever a stranger came to the door.|shy|bold=brave and confident;hungry=wanting food;famous=well known|Hiding from strangers shows timidity
B|The students ______ the results of their experiment in a chart so the class could see them clearly.|organized|destroyed=ruined completely;forgot=failed to remember;whispered=said softly|Putting results in a chart arranges them clearly
M|The museum guard asked visitors to <u>keep</u> a safe distance from the paintings.|maintain|own permanently;store for later;delay someone|Visitors should stay at a distance
B|The old photograph was ______ and faded, but you could still see the faces of the family.|worn|brand-new=never used;colorful=bright;enormous=very large|A faded photo shows signs of age and use
B|Because she wanted to ______ money for a new bike, Lina saved her allowance every week.|save|spend=to use up;lose=to no longer have;borrow=to take temporarily|Saving her allowance is how she gathers money
M|The gardener will <u>plant</u> tomato seeds in early spring.|put in the ground to grow|industrial factory building;hide evidence secretly;place firmly in position|Seeds are put in soil to grow
B|The tiny village is ______ by mountains on all sides, making it hard to reach.|surrounded|overshadowed=made less noticeable;forgotten=no longer remembered;painted=covered with color|Mountains on all sides enclose the village
B|The dog was ______ after its long walk and fell asleep as soon as it got home.|tired|wide awake=fully alert;nervous=anxious;hungry=wanting food|Falling asleep right away shows tiredness
M|The firefighters worked to <u>contain</u> the fire before it spread to nearby homes.|keep within limits|hold inside a box;include as a part;hide one's feelings|They stopped the fire from spreading
B|The class voted to ______ money from the bake sale to the animal shelter.|donate|deposit=put in a bank;hide=to conceal;waste=to use carelessly|Giving money to a shelter is donating it
B|The thunderstorm was so ______ that the windows rattled with each clap of thunder.|loud|quiet=making little noise;gentle=soft;distant=far away|Rattling windows come from loud thunder
M|The recipe calls for a <u>pinch</u> of salt.|small amount|tight squeeze;difficult situation;sharp nip of the skin|Only a small amount of salt is needed
B|The new student felt ______ on her first day, but she soon made friends.|nervous|confident=sure of oneself;angry=upset;bored=uninterested|Feelings on a first day often involve worry before making friends
B|The farmer ______ the fields with water from a nearby stream.|irrigated|fertilized=enriched with nutrients;painted=covered with color;sold=exchanged for money|Bringing water to fields is irrigating
M|The scientist's <u>findings</u> surprised everyone at the conference.|results|lost items recovered;legal decisions;discoveries of treasure|Her research results were surprising
B|The city built a ______ wall along the beach to protect homes from high waves.|sturdy|fragile=easily broken;colorful=bright;invisible=unable to be seen|Protection from waves requires a strong wall
B|The library asks visitors to speak ______ so that others can read in peace.|quietly|loudly=with a lot of noise;quickly=fast;rudely=impolitely|Letting others read in peace requires low voices
M|The player tried to <u>block</u> the ball before it reached the goal.|stop|city section;solid piece of wood;period of time|The player wanted to stop the ball
B|The river ______ over the years, changing its path through the valley.|shifted|froze=turned to ice;vanished=disappeared;paused=stopped briefly|Changing its path means it moved
B|Bats use sound to ______ insects in the dark.|locate|frighten=scare;scare=to frighten;draw=to sketch|Using sound in the dark helps bats find insects
M|The chef will <u>prepare</u> a special meal for the guests.|make ready|train for a test;get emotionally ready;write a draft|The chef will cook the meal
B|The students were ______ when the principal announced an extra week of vacation.|thrilled|disappointed=let down;confused=puzzled;annoyed=irritated|Extra vacation would delight students
B|The test was ______, so most students finished it in less than twenty minutes.|short|lengthy=very long;challenging=difficult;exhausting=very tiring|Finishing quickly suggests the test was brief
M|The hikers reached the <u>peak</u> just before sunset.|top of a mountain|highest level of activity;front part of a cap;best point of a career|They reached the summit
B|The museum's dinosaur skeleton is a ______; the real bones are stored in a laboratory.|copy|original=the first version;fossil=preserved remains;mistake=an error|The real bones are elsewhere, so the display is a replica
B|Because the path was icy, Jamal walked ______ to avoid slipping.|slowly|rapidly=very fast;carelessly=without care;proudly=with pride|Avoiding slips on ice requires slow steps
M|The school will <u>hold</u> a concert in the gym next Friday.|host|grasp in one's hands;contain a quantity;keep in custody|The school will put on a concert
B|The farmers hoped for rain because the crops were ______ from the long dry spell.|suffering|thriving=growing well;sleeping=resting;celebrating=having a party|A long dry spell harms crops
B|The tall grass provides ______ for rabbits hiding from foxes.|cover|danger=risk of harm;food=something to eat;noise=loud sound|Hiding requires a place to stay unseen
M|The students will <u>share</u> their poems with the class.|present to others|divide into portions;own jointly;part of a company|Students will read their poems to classmates
B|The ______ of the storm left many streets flooded and trees knocked over.|aftermath|beginning=the start;forecast=a prediction;silence=absence of sound|The damage came after the storm
B|The chef ______ the vegetables into small pieces before adding them to the soup.|chopped|froze=turned to ice;planted=put in the ground;washed=cleaned with water|Small pieces come from cutting
M|The class's plan to clean the park <u>gained</u> support from many neighbors.|received|put on weight;reached a place;increased in speed|Neighbors gave support to the plan
B|Because the cat was ______, it came running whenever someone opened a can of food.|hungry|full=having eaten enough;sleepy=ready to sleep;frightened=scared|Running toward food suggests hunger
B|The old house was ______ for many years before a young family moved in and fixed it up.|empty|crowded=full of people;famous=well known;expensive=costing a lot|No one lived there until the family arrived
M|The museum plans to <u>expand</u> its collection of modern art.|make larger|explain in more detail;stretch out the arms;become bigger by swelling|The collection will grow
B|The weather was ______, with bright sunshine and a cool breeze.|pleasant|stormy=rough and rainy;freezing=extremely cold;gloomy=dark and dull|Sunshine and a cool breeze are enjoyable
B|The students ______ their classroom with paper snowflakes for the winter party.|decorated|vacuumed=cleaned with a vacuum;rearranged=moved around;locked=secured with a key|Snowflakes are used to make the room festive
M|Rosa's <u>bright</u> idea solved the problem in minutes.|clever|giving off light;vivid in color;cheerful and lively|Solving quickly shows the idea was smart
B|The giant tortoise moves ______, taking several minutes to cross a short path.|slowly|swiftly=quickly;noisily=loudly;gracefully=elegantly|Several minutes for a short path shows slowness
B|The doctor told Ben to ______ his ankle by not walking on it for a week.|rest|exercise=to work out;twist=to turn sharply;paint=to cover with color|Not walking on it lets the ankle heal
M|The team <u>tackled</u> the difficult project with enthusiasm.|dealt with|knocked to the ground;fished with gear;grabbed forcefully|The team took on the project
B|The ______ of the two paintings is striking: one is bright and cheerful, while the other is dark and gloomy.|contrast|similarity=likeness;price=cost;size=how large something is|The paintings are very different
B|The kitten's fur was so ______ that it felt like touching a cloud.|soft|rough=not smooth;wet=covered in water;thin=not thick|Feeling like a cloud means very soft
M|The company hopes to <u>capture</u> a larger share of the market.|gain|take as a prisoner;photograph;record in writing|The company wants more customers
B|The young plant grew ______ after it was moved to a sunnier spot.|quickly|backward=in reverse;silently=without sound;poorly=badly|More sun helps plants grow fast
B|Because the restaurant was ______, we had to wait an hour for a table.|crowded|deserted=empty of people;closed=not open;quiet=making little noise|A long wait means many people were there
M|The coach praised the team's <u>strong</u> defense in the final quarter.|effective|having powerful muscles;intense in flavor;firmly held in belief|The defense worked well
B|The students ______ the bird's behavior for a week and wrote down what they saw.|observed|ignored=paid no attention to;imagined=pictured in the mind;disturbed=bothered|Writing down what they saw requires watching carefully
B|The ______ path through the forest was easy to follow because it was marked with signs.|clear|hidden=out of sight;tangled=twisted together;narrowest=thinnest|Signs make a path easy to follow
M|The old tree's roots <u>run</u> deep under the ground.|extend|move quickly on foot;operate a machine;manage a business|The roots reach deep
B|The magician's trick was so ______ that no one could figure out how it worked.|puzzling|obvious=easy to see;boring=dull;familiar=well known|No one understood how it worked
B|The city's new park will ______ a playground, a pond, and walking trails.|include|remove=to take away;forget=to fail to remember;destroy=to ruin|The park will contain these features
M|The hikers packed <u>light</u> so they could move quickly up the trail.|with little weight|with bright colors;in a cheerful mood;in a pale shade|They carried little
B|The lake was so ______ that we could see fish swimming near the bottom.|clear|muddy=full of mud;cold=low in temperature;deep=far down|Seeing the bottom requires clear water
B|Maria's grandmother ______ her how to knit when she was seven years old.|taught|asked=questioned;reminded=helped remember;interrupted=stopped someone speaking|Learning a skill from someone means being taught
M|The town will <u>celebrate</u> its hundredth birthday with a parade.|mark with festivities|praise publicly;perform a ceremony;make famous worldwide|The town will have a party
B|The ______ runner crossed the finish line first and raised her arms in victory.|fastest|slowest=the least fast;youngest=the least old;quietest=the least loud|Finishing first means she was the fastest
B|Because the store was ______ of milk, Dad bought juice instead.|out|full=completely filled;proud=pleased;afraid=scared|The store had no milk left
M|The students were asked to <u>support</u> the school's food drive by bringing canned goods.|help|hold up physically;provide a living for;agree with an opinion|Bringing cans helps the drive
B|The bridge is ______ enough to hold the weight of large trucks.|strong|weak=not strong;narrow=not wide;colorful=bright|Holding heavy trucks requires strength
B|The ______ smell of fresh bread drifted out of the bakery and into the street.|delicious|awful=very bad;rotten=decayed;unpleasant=not enjoyable|The smell draws people toward the bakery
M|The coach decided to <u>change</u> the team's strategy at halftime.|alter|exchange money;put on different clothes;switch buses|The coach made the strategy different
`);
const WE3=L(`
B|The soccer team ______ hard all week and won the championship on Saturday.|practiced|rested=relaxed;complained=expressed unhappiness;slept=was asleep|Winning follows hard work
M|The museum's guide will <u>lead</u> visitors through the ancient Egypt exhibit.|guide|be in first place;heavy gray metal;cause to happen|The guide will take visitors around
B|Because the lemonade was too ______, Aisha added more sugar.|sour|sweet=sugary;warm=slightly hot;fizzy=bubbly|Adding sugar fixes a sour taste
B|The new library is ______ than the old one, with twice as many books and computers.|larger|smaller=less big;older=less new;quieter=less loud|Twice as many books require more space
M|The team's goal is to <u>raise</u> money for a new playground.|collect|lift upward;bring up children;mention a topic|The team wants to gather funds
B|The ______ bird flew away as soon as the cat came near.|frightened|fearless and calm=not scared at all;sleepy=tired;friendly=kind|Flying away from a cat shows fear
B|The students ______ their own volcano models using clay and baking soda.|built|destroyed=ruined;bought=paid for;described=told about|Using clay means they made the models
M|The coach asked everyone to <u>form</u> a circle in the middle of the field.|make|document to fill out;shape of a body;physical condition|Players should arrange themselves into a circle
B|The ______ baby slept through the entire car ride.|peaceful|restless=unable to relax;noisy=loud;hungry=wanting food|Sleeping through a ride shows calm
B|Owls are ______, which means they are active mostly at night.|nocturnal|colorful=bright;enormous=very large;talkative=likes to talk|Being active at night is the definition given
M|The students had to <u>answer</u> questions about the story they read.|respond to|pick up a phone;solve a puzzle;be responsible to someone|Students must reply to questions
B|The storm ______ the power lines, leaving the town without electricity.|damaged|repaired=fixed;painted=covered with color;measured=found the size of|Being left without electricity shows harm
B|The ______ kitten climbed to the top of the bookshelf and knocked over a vase.|curious|lazy=not wanting to move;sleepy=tired;cautious=careful about danger|Climbing to explore shows curiosity
M|The teacher will <u>collect</u> the homework at the start of class.|gather|save as a hobby;regain calm;pick up a person|The teacher takes in the homework
B|The mountain air was so ______ that the hikers wore jackets even in July.|cold|warm=slightly hot;humid=damp;still=not moving|Wearing jackets in July means it was cold
B|The puzzle was ______, so it took the family several days to finish.|difficult|effortless=requiring no effort;colorful=bright;tiny=very small|Taking days shows it was hard
M|The volunteers will <u>serve</u> lunch to the guests at noon.|give out food|work for someone;spend time in prison;hit a ball to start play|Volunteers will hand out lunch
B|Because the road was ______, the bus driver had to steer around many potholes.|bumpy|smooth=even;empty=having no cars;straight=not curved|Potholes make a road uneven
B|The students were ______ to see a real dinosaur fossil at the museum.|amazed|bored=uninterested;annoyed=irritated;sleepy=tired|Seeing a real fossil is exciting
M|The children <u>built</u> a snowman in the front yard.|made|had a certain body type;developed gradually;established a business|They made a snowman
B|The ______ cheetah chased the gazelle across the grassland.|swift|sluggish=slow;sleepy=tired;gentle=soft|Chasing a gazelle requires speed
B|The museum ______ the ancient vase behind glass so no one could touch it.|protected|shattered=broke into pieces;sold=exchanged for money;painted=covered with color|Glass keeps the vase safe
M|The musician <u>practices</u> the violin for two hours every day.|rehearses|carries out customs;works as a doctor;makes a habit of|She plays to improve
B|The family ______ a tree in the backyard to celebrate the baby's birth.|planted|cut=sliced;climbed=went up;painted=covered with color|Celebrating a birth with a tree means putting it in the ground
B|The pond was ______ in the winter, so the kids went ice skating.|frozen|flooded=overflowing;muddy=full of mud;drained=emptied|Ice skating requires frozen water
M|The mayor promised to <u>fix</u> the potholes on Main Street.|repair|decide on a date;attach firmly;prepare food|The potholes will be repaired
B|The ______ teacher explained the math problem again until every student understood it.|patient|impatient=easily annoyed;absent=not present;confused=puzzled|Explaining repeatedly shows patience
B|The robin ______ worms for its babies every few minutes.|gathered|scattered=spread apart;painted=covered with color;buried=put underground|Feeding babies requires collecting food
M|The students will <u>visit</u> the science museum next Tuesday.|go to see|chat with a friend;inflict a punishment;stay as a guest|Students will go to the museum
B|The ______ of the old castle were covered in moss and ivy.|walls|windows=openings for light;doors=entrances;roofs=tops of buildings|Moss and ivy grow on walls
B|The new smartphone is so ______ that it can survive being dropped in water.|durable|fragile=easily broken;expensive=costing a lot;colorful=bright|Surviving water shows toughness
M|The puppy <u>fetched</u> the ball and brought it back to its owner.|went and got|sold for a price;attracted greatly;delivered a blow|The puppy retrieved the ball
B|The town's oldest citizen ______ her one hundredth birthday with a big party.|celebrated|overlooked=failed to notice;ignored=paid no attention to;canceled=called off|A big party marks the occasion
B|Because the lecture was ______, some students fell asleep.|dull|exciting=thrilling;brief=short;loud=noisy|Falling asleep suggests boredom
M|The hikers <u>followed</u> the river until they reached the waterfall.|went along|came after in time;obeyed rules;understood an argument|They walked beside the river
B|The ______ lion rested in the shade after its big meal.|satisfied|hungry=wanting food;frightened=scared;angry=upset|Resting after a big meal suggests fullness
B|The chef ______ the cake with strawberries and whipped cream.|topped|bought=paid for;hid=concealed;weighed=measured the weight of|Strawberries and cream go on top
M|The students had to <u>explain</u> how they solved the math problem.|describe|make excuses for;justify wrongdoing;interpret a dream|Students must tell how they solved it
B|The hot sun ______ the snow on the roof by noon.|melted|froze=turned to ice;colored=changed the color of;hid=concealed|The sun turns snow to water
B|The tour guide spoke ______, so everyone in the large group could hear her.|loudly|softly=quietly;rarely=not often;nervously=anxiously|A large group needs to hear her
M|The artist likes to <u>capture</u> everyday moments in her paintings.|depict|catch as a prisoner;win control of;take by force|She shows everyday moments in art
B|The old dog was ______ but still enjoyed short walks in the park.|slow|speedy=fast;noisy=loud;young=not old|Short walks suit an old, slow dog
B|The students ______ the stars through a telescope on the school roof.|viewed|counted=found the number of;named=gave names to;painted=covered with color|A telescope is used to look at stars
M|The bakery will <u>close</u> early on the holiday.|stop operating|move nearer;shut a door firmly;end a deal|The bakery will shut early
B|The puppy was ______ to its owner, following her everywhere she went.|loyal|unfriendly=not friendly;distant=far away;angry=upset|Following everywhere shows devotion
B|The glass of water was ______, so Tomas filled it up again.|empty|full=completely filled;cold=low in temperature;broken=damaged|Filling it up again means it had no water
M|The museum <u>houses</u> thousands of ancient coins.|contains|provides homes for people;buildings for living in;audiences in theaters|The museum keeps the coins
B|The winter coat kept Ava ______ during the snowy walk to school.|warm|wet=covered in water;sleepy=tired;hungry=wanting food|A coat protects from the cold
B|The ______ crowd cheered as the team scored the winning goal.|excited|sluggish=slow and tired;silent=without sound;sleepy=tired|Cheering shows excitement
M|The scientists hope to <u>solve</u> the mystery of why the birds disappeared.|find the answer to|dissolve in liquid;pay off a debt;settle a dispute|They want to figure it out
B|The river ______ through the valley, winding past farms and small towns.|flows|jumps=leaps;sleeps=rests;hides=conceals itself|A river moves steadily through land
B|The ______ instructions made it easy to put together the new bookshelf.|simple|confusing=unclear;missing=absent;ancient=very old|Easy assembly comes from clear instructions
M|The farmer will <u>harvest</u> the corn in September.|gather ripe crops|result of an action;season of gathering;collection of data|The corn will be picked
B|The children ______ in the pool all afternoon on the hot summer day.|splashed|whispered=spoke softly;argued=disagreed;slept=rested|Playing in a pool involves splashing
B|The ______ path was covered in ice, so the principal closed it for the day.|slippery|sheltered=protected from weather;wide=broad;sunny=bright with sun|Ice makes a path slippery
M|The author <u>describes</u> the city as busy and full of life.|portrays|draws a geometric figure;traces a path;reports officially|The author presents the city in words
B|The fire ______ quickly through the dry grass.|spread|stopped=came to an end;froze=turned to ice;rested=relaxed|Dry grass lets fire move fast
B|Because the students worked ______, they finished the project a week early.|efficiently|lazily=without effort;slowly=not fast;carelessly and slowly=without care or speed|Finishing early shows good use of time
`);
const WE4=L(`
B|The new stadium can ______ more than fifty thousand fans.|hold|sell=exchange for money;forget=fail to remember;scare=frighten|A stadium's size is measured by how many people it fits
M|The store will <u>offer</u> a discount on winter coats next week.|provide|propose marriage;present as a gift to a god;make an attempt|The store will give a lower price
B|The ______ squirrel darted up the tree when the dog barked.|startled|calm=relaxed;sleepy=tired;unbothered=not disturbed|A sudden bark frightens the squirrel
B|The class took a ______ break between lessons to stretch and get water.|short|permanent=lasting forever;boring=dull;expensive=costing a lot|A break between lessons is brief
M|The river <u>divides</u> the city into two parts.|separates|performs arithmetic division;shares out portions;causes disagreement among people|The river splits the city
B|The garden was ______ with weeds after the family's long vacation.|overgrown|decorated=made attractive;frozen=turned to ice;emptied=made empty|Weeds grew while no one tended it
B|The students ______ the map carefully before starting their hike.|studied|folded=bent over;colored=shaded;crumpled=crushed|Before a hike, they look at the map closely
M|Kenji's kind words <u>touched</u> his grandmother deeply.|moved emotionally|made physical contact with;reached a level;damaged slightly|The words affected her feelings
B|The ______ music made everyone want to get up and dance.|lively|gloomy=sad and dark;silent=without sound;boring=dull|Music that makes people dance is energetic
B|The old bicycle was ______, so Dana cleaned it and replaced its rusty chain.|neglected|polished=shiny from rubbing;brand-new=never used;expensive=costing a lot|A rusty chain shows it hadn't been cared for
M|The explorers hoped to <u>reach</u> the summit by noon.|arrive at|stretch out a hand;contact by phone;influence someone|They wanted to get to the top
B|Because the movie theater was ______, Kai could choose any seat he wanted.|empty|packed=very crowded;closed=not open;noisy=loud|Any seat available means few people were there
B|The ______ waves knocked over the children's sandcastle.|powerful|tiny=very small;delicate=soft and light;frozen=turned to ice|Knocking over a sandcastle requires force
M|The team will <u>meet</u> in the library after school.|gather|be introduced to;satisfy a requirement;touch or join|The team will come together
B|The bees ______ pollen from flower to flower, helping plants produce seeds.|carry|eat=consume;hide=conceal;paint=cover with color|Moving pollen between flowers helps plants
B|The forecast predicted ______ skies, so we packed our umbrellas.|rainy|sunny=bright with sun;clear=cloudless;starry=full of stars|Umbrellas are needed for rain
M|The artist used a thin brush to add <u>fine</u> details to the painting.|very small and delicate|of high quality;acceptable or satisfactory;a money penalty|The details are tiny and precise
B|The ______ hikers finally reached the cabin after walking for ten hours.|weary|energetic=full of energy;eager=excited;lost=unable to find the way|Ten hours of walking is tiring
B|Because the cookies were ______, they broke apart as soon as Eli picked them up.|crumbly|elastic=stretchy;frozen=turned to ice;sticky=gluey|Breaking apart easily means crumbly
M|The students will <u>track</u> the weather every day for a month.|record and follow|leave footprints;path for running;railroad line or rails|Students will keep a record
B|The ______ tower could be seen from every part of the city.|tall|short=not tall;hidden=concealed;narrow=not wide|Being visible everywhere requires height
B|The recipe ______ three cups of flour and two eggs.|requires|excludes=leaves out;forgets=fails to remember;paints=covers with color|The recipe lists what is needed
M|The ship <u>sailed</u> across the ocean in three weeks.|traveled by water|moved smoothly through the air;was sold at a discount;glided gracefully along|The ship crossed the sea
B|The ______ dog wagged its tail at every person who walked by.|friendly|aggressive=ready to attack;sleepy=tired;hidden=concealed|Wagging at everyone shows friendliness
B|Because it was ______ outside, the children played indoors.|raining|pleasant and mild=comfortable;warm=pleasantly hot;calm=still|Playing indoors suggests bad weather
M|The city plans to <u>build</u> a new library next year.|construct|develop gradually over time;increase in intensity;physical shape of a body|The city will make a new building
B|The ______ baby giraffe stood up within an hour of being born.|wobbly|steady=firm;tall=high;sleepy=tired|A newborn giraffe standing up is unsteady
B|The museum ______ visitors to take photos of the exhibits without flash.|allows|forbids=does not permit;forgets=fails to remember;pays=gives money to|Taking photos without flash is permitted
M|The doctor asked Lucy to <u>describe</u> her symptoms.|tell about|draw a shape;trace a path;label with a name|Lucy should say what she feels
B|The ______ night sky was filled with thousands of stars.|clear|cloudy=covered by clouds;bright=full of light;stormy=rough with storms|Seeing thousands of stars requires a cloudless sky
B|The children were ______ when they heard the ice cream truck coming down the street.|delighted|upset=unhappy;bored=uninterested;disgusted=strongly displeased|An ice cream truck brings joy
M|The class <u>finished</u> the book on Friday.|completed|polished a surface;destroyed completely;gave a final coat to|The class read to the end
B|The volunteers ______ food to families in need every Saturday.|deliver|withhold=keep back;waste=use carelessly;hide=conceal|Bringing food to families is delivering it
B|The tall trees ______ the house from the strong winter winds.|shield|expose=leave unprotected;paint=cover with color;lift=raise up|Trees block the wind to protect the house
M|The coach told the players to <u>watch</u> the ball closely.|keep their eyes on|wristwatch;period of guard duty;stay awake at night|Players should look at the ball
B|The ______ stars were too faint to see without a telescope.|distant|adjacent=next to;bright=shining;huge=very large|Faint stars are far away
B|The family ______ their old toys to a children's hospital.|donated|auctioned=sold to the highest bidder;broke=damaged;lost=misplaced|Giving toys to a hospital is donating
M|The bus will <u>pick up</u> students at seven o'clock.|collect|lift with the hands;learn informally;improve gradually|The bus will take students on board
B|The ______ ice made the sidewalk dangerous to walk on.|slick|rough=uneven;dry=without water;thick=deep|Dangerous ice is slippery
B|The class ______ the science experiment three times to be sure of the results.|repeated|postponed=delayed;forgot=failed to remember;hid=concealed|Being sure requires doing it again
M|The painting <u>shows</u> a family having a picnic by a lake.|depicts|proves a point;guides someone to a place;performances on stage|The painting portrays a scene
B|The ______ cat refused to come out from under the bed during the thunderstorm.|scared|brave=fearless;hungry=wanting food;sleepy=tired|Hiding during thunder shows fear
B|The town library ______ free books to children every summer.|gives|sells=exchanges for money;hides=conceals;burns=sets on fire|Free books are handed out
M|The sun <u>rose</u> over the mountains at six in the morning.|came up|increased in amount;stood up;flower with thorns|The sun appeared
B|The ______ stream was easy to cross by stepping on rocks.|shallow|deep=far down;wide=broad;rushing=moving fast|Stepping across on rocks requires low water
B|The ______ room was filled with plants, books, and comfortable chairs.|cozy|empty=containing nothing;cold=low in temperature;dark=without light|Plants, books, and comfortable chairs make a room inviting
M|The teacher will <u>grade</u> the essays over the weekend.|evaluate|slope of a road;school year level;smooth a surface|The teacher will score the essays
B|The ______ snow made the whole town look white and quiet.|fresh|melted=turned to water;dirty=not clean;thin=not thick|New snow covers everything in white
B|The children ______ the story so much that they asked to hear it again.|enjoyed|disliked=didn't like;forgot=failed to remember;ignored=paid no attention to|Asking again shows they liked it
M|The dog <u>guarded</u> the house while the family was away.|protected|watched suspiciously;limited carefully;kept secret|The dog kept the house safe
B|The ______ waterfall could be heard from far down the trail.|roaring|trickling=flowing in a thin stream;frozen=turned to ice;tiny=very small|Hearing from far away means it was loud
B|Because the play was ______, the actors performed it again the next weekend.|successful|canceled=called off;boring=dull;unfinished=not completed|Performing again suggests it went well
M|The students will <u>plant</u> flowers around the school sign.|put in soil|factory;hide evidence;place firmly|Flowers will be placed in the ground
B|The ______ roads made driving difficult after the winter storm.|icy|dry=without water;smooth=even;empty=having no cars|Winter storms leave roads covered in ice
B|The small boat ______ gently on the calm lake.|drifted|crashed=hit hard;sank=went under;raced=moved very fast|Gentle movement on a calm lake is drifting
M|The hikers took a <u>break</u> at the top of the hill.|short rest|crack or split;sudden escape;lucky chance|They rested briefly
B|The ______ librarian helped every student find the right book.|helpful|rude=impolite;unfriendly=not kind;sleepy=tired|Helping every student shows helpfulness
B|Because the paint was still ______, the sign said "Do Not Touch."|wet|dry=without water;old=not new;faded=lost color|"Do Not Touch" warns about fresh paint
M|The chef <u>seasoned</u> the soup with salt and pepper.|flavored|experienced;dried out wood;went through seasons|The chef added flavor
B|The ______ puppy chewed on everything it could find.|playful|calm=relaxed;elderly=old;serious=not joking|Chewing everything shows playfulness
B|The bright colors of the poison dart frog ______ predators that it is dangerous to eat.|warn|invite=ask to come;feed=give food to;hide=conceal|Bright colors signal danger
`);
const WE5=L(`
B|The ______ lighthouse guided ships safely into the harbor for over a century.|reliable|abandoned=left empty;hidden=concealed;tiny=very small|Guiding ships for a century shows dependability
M|The young writer hopes to <u>publish</u> her first book next year.|release to the public|announce formally;make widely known gossip;print in a newspaper column|She wants her book released
B|The ______ hedgehog curled into a ball when the dog sniffed it.|nervous|relaxed=calm;hungry=wanting food;famous=well known|Curling up is a defensive reaction
B|The class ______ the plants daily to make sure the soil stayed moist.|watered|dried=removed moisture from;painted=covered with color;moved=changed position of|Keeping soil moist requires watering
M|The hiker <u>spotted</u> a deer at the edge of the forest.|noticed|covered with dots;lent money to;stained with marks|She saw the deer
B|Because the road was ______, the trip took twice as long as usual.|congested|empty=having no cars;uncrowded=not busy;short=not long|A longer trip suggests heavy traffic
B|The ______ song stayed in Leo's head all day.|catchy|forgettable=easy to forget;silent=without sound;lengthy=very long|A song that stays in your head is catchy
M|The students will <u>compete</u> in the state science fair next month.|take part in a contest|fight in a war;argue loudly in public;rival in quality|Students will enter the contest
B|The museum ______ a special exhibit about the history of flight.|opened|closed=shut;forgot=failed to remember;broke=damaged|A new exhibit becomes available when it opens
B|The sandwiches were ______, so the picnic guests ate every one.|tasty|stale=old and dry;burnt=overcooked;frozen=turned to ice|Eating every one suggests they were delicious
M|The fence <u>marks</u> the edge of the farmer's property.|shows the location of|grades on a test;leaves stains or scratches on;targets of a scam|The fence indicates the boundary
B|The ______ elephant used its trunk to spray water over its back.|enormous|tiny=very small;silent=without sound;miniature=very small|Elephants are very large
B|The chef ______ fresh herbs from her garden to flavor the soup.|picked|buried=put underground;froze=turned to ice;painted=covered with color|Getting herbs from a garden means picking them
M|The student council will <u>vote</u> on the new dress code.|make a decision by ballot|express an opinion casually;give a right to;propose a suggestion|Members will decide by voting
B|The ______ ending of the book made many readers cry.|sad|funny=humorous;silly=foolish;boring=dull|Readers cry at sad endings
B|The farmers worked ______ to harvest the crops before the first frost.|quickly|lazily=without effort;silently=without sound;rarely=not often|Finishing before frost requires speed
M|The children <u>ran</u> to the playground as soon as recess began.|moved quickly on foot|operated a machine;managed a business;flowed along as a liquid|The children hurried to play
B|The ______ hallway was decorated with students' artwork.|colorful|plain white=without color;dusty=covered with dust;dark=without light|Artwork adds color
B|The new science teacher ______ the students by letting them build their own robots.|inspired|bored=made uninterested;scolded=criticized;confused=puzzled|Building robots would motivate students
M|The hikers used a compass to <u>find</u> their way back to camp.|discover|decide in court;consider to be;obtain by effort|The compass helped them locate the route
B|The puppy's ______ bark woke up the whole family.|loud|quiet=making little noise;gentle=soft;distant=far away|Waking a whole family requires volume
B|Because the chair was ______, Grandpa put a cushion on it.|hard|soft=not firm;broken=damaged;tiny=very small|A cushion makes a hard chair comfortable
M|The museum will <u>loan</u> several paintings to a gallery in Paris.|lend temporarily|borrow money;give permanently;sell at a discount|The paintings will be sent for a time
B|The ______ baby bird waited in the nest for its mother to return.|hungry|full=having eaten enough;grown=adult;silent=without sound|Waiting for the mother suggests it needs food
B|The students ______ the results of the survey and made a bar graph.|counted|ignored=paid no attention to;lost=misplaced;painted=covered with color|Making a graph requires counting responses
M|The old clock <u>struck</u> twelve at midnight.|sounded|hit forcefully;discovered suddenly;made a deal|The clock chimed
B|The water in the lake was ______ enough for a swim in July.|warm|frozen=turned to ice;muddy=full of mud;dangerous=unsafe|Swimming comfortably requires warm water
B|The ______ market sold fruits, vegetables, and fresh flowers.|outdoor|empty=containing nothing;closed=not open;abandoned=left empty|The market had goods for sale in the open air
M|The class will <u>study</u> the life cycle of frogs this month.|learn about|room for reading;artist's sketch;careful examination by a doctor|The class will learn the topic
B|The explorer ______ a map of the island so others could find their way.|drew|tore=ripped;hid=concealed;forgot=failed to remember|Making a map helps others
B|The sky turned ______ as the storm clouds rolled in.|dark|bright=full of light;clear=cloudless;pink=light red|Storm clouds block light
M|The baker <u>rolled</u> the dough into a thin sheet.|flattened with a rolling pin|moved by turning over;made a deep sound;swayed gently from side to side|She spread the dough flat
B|The ______ kitten slept curled up on the warm blanket.|tiny|giant=very large;angry=upset;noisy=loud|Kittens are small
B|Because the fruit was ______, it was too hard to eat.|unripe|overripe=too ripe;sweet=sugary;soft=not firm|Hard fruit isn't ripe
M|The team <u>scored</u> a goal in the last minute of the game.|earned a point|scratched a line;wrote music;criticized harshly|The team got a goal
B|The ______ farmer woke up before sunrise every day to feed the animals.|hardworking|lazy=not wanting to work;sleepy=tired;lazy and idle=not wanting to work|Waking early to work shows diligence
B|The kids ______ across the field to catch the ice cream truck.|raced|crawled=moved on hands and knees;strolled=walked slowly;tiptoed=walked quietly|Catching a truck requires speed
M|The author <u>signed</u> copies of her book at the store.|wrote her name on|hired under contract;gestured with hands;agreed formally|She autographed the books
B|The ______ pond was home to frogs, turtles, and dragonflies.|peaceful|empty=containing nothing;frozen=turned to ice;turbulent=rough and disturbed|The pond supports many calm creatures
B|The students ______ their seats when the fire alarm rang.|left|kept=held on to;painted=covered with color;fixed=repaired|A fire alarm means leaving the room
M|The farmer <u>raised</u> chickens and goats on his land.|bred and cared for|lifted upward;increased in price;mentioned a question|He kept animals on the farm
B|The ______ clock in the hallway had stopped working years ago.|antique|modern=new;digital=electronic;tiny=very small|An old clock that stopped years ago is antique
B|The ______ gardener knew the name of every plant in the park.|knowledgeable|inexperienced=lacking experience;careless=without care;confused=puzzled|Knowing every plant name shows knowledge
M|The students <u>cleared</u> the table after lunch.|removed items from|proved innocent;became transparent;jumped over|They took the dishes away
B|The ______ crowd waited in line for hours to buy concert tickets.|patient|impatient=easily annoyed;tiny=very small;sleepy=tired|Waiting for hours requires patience
B|The squirrel ______ nuts in the ground to eat during the winter.|buried|dug up=removed from the ground;painted=covered with color;threw=tossed|Saving nuts in the ground is burying
M|The river <u>bends</u> sharply near the old mill.|curves|bows politely;changes a rule;shapes metal|The river turns
B|The ______ hiker was prepared with a map, water, and a flashlight.|careful|careless=without care;lost=unable to find the way;hungry=wanting food|Bringing supplies shows caution
B|The ______ of the ocean was calm and blue on the sunny morning.|surface|seafloor=bottom of the sea;edge=border;noise=sound|Calm and blue describes the top of the water
M|The chef at the corner restaurant is <u>noted</u> for her spicy soups.|well known|written down briefly;observed carefully;played as a musical tone|Being known for a dish means being famous for it
B|The family ______ their house before the holiday guests arrived.|cleaned|left=departed from;sold=exchanged for money;painted=covered with color|Preparing for guests involves tidying up
B|The ______ candle filled the room with the smell of vanilla.|scented|unscented=having no smell;broken=damaged;plain=without decoration|A candle with a smell is scented
M|The students <u>checked</u> their answers before turning in the test.|reviewed|patterned with squares;stopped or restrained;deposited luggage|They looked over their answers
B|The ______ mountain was covered with snow all year round.|towering|miniature=very small;sandy=covered with sand;flat=level|Snow all year appears on tall mountains
B|The students ______ the seeds in wet paper towels to see if they would sprout.|placed|ate=consumed;painted=covered with color;threw=tossed|Seeds are put in towels to sprout
M|The cat <u>jumped</u> onto the kitchen counter.|leaped|increased suddenly;attacked without warning;skipped ahead|The cat sprang up
`);
const WE6=L(`
B|The ______ path led through a dark forest and over a wooden bridge.|winding|straight=not curved;paved=covered in asphalt;crowded=full of people|A path through a forest and over a bridge twists and turns
M|The store <u>carries</u> many kinds of fresh bread.|sells|lifts and moves;is pregnant with;wins an election in|The store has bread for sale
B|The children were ______ when their grandparents arrived for a surprise visit.|overjoyed|disappointed=let down;frightened=scared;bored=uninterested|A surprise visit from grandparents brings happiness
B|The ______ rooster woke the whole farm at dawn.|noisy|silent=without sound;sleepy=tired;tiny=very small|Waking everyone requires noise
M|The students <u>plan</u> to visit the aquarium in May.|intend|map or drawing;scheme;list of steps|The students mean to go
B|Because the water was ______, the swimmers wore wetsuits.|chilly|warm=slightly hot;shallow=not deep;clear=see-through|Wetsuits keep swimmers warm in cold water
B|The ______ hawk circled high above the field, searching for mice.|watchful|sleepy=tired;careless=without care;noisy=loud|Searching for mice requires close attention
M|The bakery <u>opens</u> at seven o'clock every morning.|begins business|unfolds;reveals a secret;makes a hole in|The bakery starts serving customers
B|The class ______ the recipe to make enough cookies for the whole school.|doubled|shortened=made shorter;forgot=failed to remember;burned=set on fire|Making more cookies requires a bigger recipe
B|The ______ old tree had been standing in the park for more than two hundred years.|ancient|young=not old;tiny=very small;plastic=made of plastic|Two hundred years is very old
M|The students will <u>act</u> in the school play next month.|perform a role|take action;law passed by government;pretend falsely|Students will have parts in the play
B|The sailors were ______ to see land after weeks at sea.|relieved|annoyed=irritated;bored=uninterested;confused=puzzled|Seeing land after weeks brings comfort
B|The ______ bee buzzed from flower to flower all afternoon.|busy|lazy=not wanting to work;silent=without sound;frozen=turned to ice|Moving from flower to flower shows activity
M|The hikers <u>crossed</u> the river on a narrow bridge.|went across|angered;drew lines through;mixed breeds|They went to the other side
B|Because the test was ______, the teacher gave the students extra time.|challenging|straightforward=easy;short=brief;effortless=requiring no effort|Extra time helps with hard tests
B|The ______ blanket kept the baby warm on the cold night.|thick|flimsy=thin and weak;wet=covered with water;torn=ripped|Warmth comes from a heavy blanket
M|The mayor will <u>announce</u> the winner of the art contest tomorrow.|make known publicly|predict the future;introduce a speaker;warn of danger|The mayor will declare the winner
B|The children ______ cookies for the bake sale.|baked|tasted=tried a bit of;lost=misplaced;hid=concealed|Cookies for a sale must be made
B|The ______ wind blew the leaves off the trees.|gusty|still=not moving;warm=slightly hot;gentle=soft|Blowing leaves off trees takes strong wind
M|The museum <u>keeps</u> its oldest books in a special room.|stores|continues doing;remains fresh;fortified towers|The museum holds the books there
B|The ______ boy shared his lunch with a classmate who had forgotten hers.|generous|stingy and greedy=unwilling to share;hungry=wanting food;angry=upset|Sharing lunch shows generosity
B|The puppy ______ its toy bone in the backyard.|buried|ate=consumed;painted=covered with color;sold=exchanged for money|Dogs hide bones underground
M|The family <u>moved</u> to a new house across town.|relocated|stirred emotions in;made a proposal;changed a position in a game|The family changed homes
B|The ______ rope bridge swayed wildly in the strong wind.|flimsy|sturdy=strong;stone=made of rock;buried=underground|A bridge that sways wildly is not strong
B|The students ______ their teacher with a surprise birthday party.|honored|ignored=paid no attention to;punished=penalized;forgot=failed to remember|A party shows respect and appreciation
M|The coach will <u>choose</u> the team captain on Monday.|select|prefer;decide to act;like better|The coach will pick the captain
B|The ______ streets were lined with shops and restaurants.|busy|deserted=empty;frozen=turned to ice;silent=without sound|Shops and restaurants make streets active
B|Because the baby was ______, her parents rocked her gently to sleep.|fussy|cheerful=happy;hungry=wanting food;silent=without sound|Rocking calms an upset baby
M|The students <u>made</u> a poster about recycling.|created|earned;forced;caused to become|They produced a poster
B|The ______ fox crept quietly toward the henhouse.|sly|loud=noisy;clumsy=awkward;friendly=kind|Creeping quietly shows cunning
B|The teacher ______ the class for working so hard on the project.|praised|scolded=criticized;punished=penalized;ignored=paid no attention to|Recognizing hard work means praising
M|The store <u>stocks</u> fresh fruit every morning.|supplies|shares in a company;wooden frames for punishment;soup bases|The store fills its shelves
B|The ______ breeze made the hot day more comfortable.|cool|warm=slightly hot;dusty=full of dust;strong=powerful|Comfort on a hot day comes from cool air
B|The students ______ their lockers at the end of the year.|emptied|filled=made full;painted=covered with color;locked=secured|At the end of the year, lockers are cleaned out
M|The children <u>set</u> the table before dinner.|arranged dishes on|fixed firmly;established a rule;went down below the horizon|They prepared the table
B|The ______ bell rang to signal the end of the school day.|final|first=earliest;broken=damaged;silent=without sound|The end of the day comes with the last bell
B|The firefighters ______ the flames with water from a hose.|extinguished|fed=gave fuel to;lit=started;photographed=took pictures of|Water puts out flames
M|The author <u>wrote</u> the novel in just six months.|composed|recorded a check;sent a letter to;scratched marks on|She created the novel
B|The ______ baby deer stayed close to its mother.|young|elderly=old;fierce=aggressive;enormous=very large|A baby stays near its mother
B|Because the room was ______, the students opened the windows.|stuffy|chilly=cold;bright=full of light;spacious=roomy|Opening windows lets in fresh air
M|The team will <u>train</u> every morning before the big race.|practice|railroad cars;long back of a dress;teach an animal|The team will prepare physically
B|The ______ ocean waves pushed the small boat far off course.|powerful|motionless=not moving;tiny=very small;gentle=soft|Pushing a boat off course requires force
B|The children ______ the fallen leaves into a big pile.|raked|burned=set on fire;painted=covered with color;glued=stuck together|Gathering leaves into a pile uses a rake
M|The hikers <u>took</u> a photo at the top of the mountain.|captured with a camera|stole;required as necessary;accepted a new job offer|They photographed the view
B|The ______ actor forgot his lines on opening night.|nervous|confident=sure of oneself;famous=well known;experienced=skilled|Forgetting lines suggests nerves
B|The farmers ______ corn, beans, and squash in the same field.|grow|eat=consume;sell=exchange for money;hide=conceal|Crops are grown in a field
M|The library <u>lends</u> books, movies, and music to its members.|lets people borrow|adds a quality to;gives money at interest;offers help|Members can borrow items
B|The ______ crowd stood and cheered for the winning team.|enthusiastic|bored=uninterested;silent=without sound;uninterested=not interested|Standing and cheering shows enthusiasm
B|Because the trail was ______, the hikers had to walk single file.|narrow|wide=broad;spacious=roomy;short=not long|Single file means little room
M|The puppy quickly <u>learned</u> to sit when its owner gave the command.|came to know how|found out about news;heard about secondhand;memorized word for word|The puppy gained a new skill
`);
const WE7=L(`
B|The ______ stars twinkled brightly over the quiet desert.|countless|few=a small number;dim=faint;invisible=unable to be seen|A desert sky shows very many stars
M|The students <u>measured</u> the length of the classroom with a tape measure.|found the size of|carefully chosen, as words;restrained in manner;rhythmic, as music|They found how long it was
B|The ______ dog barked at every car that passed the house.|protective|sleepy=tired;affectionate=loving;silent=without sound|Barking at cars shows guarding behavior
B|Because the soup was ______, Mom let it cool before serving it.|steaming|frozen=turned to ice;tasteless=without flavor;thick=not watery|Letting it cool means it was very hot
M|The girl <u>waved</u> to her friends from the bus window.|moved her hand in greeting|curled her hair with an iron;gave up a right;swung a weapon wildly at|She greeted her friends
B|The ______ trail was marked with bright orange flags.|hiking|secret=hidden;flooded=covered with water;ancient=very old|A trail with flags guides hikers
B|The students ______ the garden to find out which plants attracted the most butterflies.|surveyed|destroyed=ruined;painted=covered with color;left=departed from|Finding out which plants requires looking over the garden
M|The museum <u>guards</u> watched the visitors carefully.|security workers|protective covers;sports positions;soldiers on duty|The people watching visitors keep the museum safe
B|The ______ rain soaked everyone who was caught outside.|heavy|light=gentle;warm=slightly hot;brief=short|Soaking people requires lots of rain
B|The kids ______ with excitement when the circus came to town.|buzzed|slept=rested;cried=wept;yawned=opened the mouth from tiredness|Excitement makes people lively
M|The students <u>turned in</u> their homework on time.|submitted|went to bed;reported to police;rotated inward|They handed in their work
B|The ______ baker woke at three in the morning to make bread.|dedicated|lazy=not wanting to work;forgetful=likely to forget;sleepy=tired|Waking that early shows commitment
B|Because the grass was ______, the children took off their shoes.|soft|prickly=sharp;wet=covered with water;brown=dead and dry|Taking shoes off suggests the grass felt nice
M|The ship <u>docked</u> at the harbor after a long journey.|arrived and tied up|cut short a tail;reduced pay;deducted points from a score|The ship came to shore
B|The ______ rabbit hopped quickly away from the fox.|alert|sleepy=tired;careless=without care;slow=not fast|Escaping a fox requires awareness
B|The chef ______ the pasta in boiling water for ten minutes.|cooked|froze=turned to ice;painted=covered with color;buried=put underground|Boiling water cooks pasta
M|The store <u>closes</u> at nine o'clock on weekdays.|stops doing business|moves nearer;ends a deal;shuts a book completely|The store stops serving customers
B|The ______ music at the party could be heard down the street.|booming|muffled=quiet and dull;slow=not fast;sad=unhappy|Being heard down the street means loud
B|The students ______ their essays twice before turning them in.|revised|deleted=erased;lost=misplaced;folded=bent over|Improving essays before submitting is revising
M|The dog <u>followed</u> its owner everywhere.|went after|understood an explanation;obeyed rules;came next in time|The dog walked behind its owner
B|The ______ airplane landed safely despite the storm.|large|tiny=very small;paper=made of paper;broken=damaged|Landing safely in a storm requires a big, sturdy plane
B|The new bike lane made the street ______ for cyclists.|safer|riskier=more dangerous;noisier=louder;narrower=less wide|A separate lane protects riders
M|The hikers <u>rested</u> under a shady tree.|relaxed|depended on;remained in a state;lay on a support|They took a break
B|The ______ student raised her hand to answer every question.|eager|reluctant=unwilling;sleepy=tired;absent=not present|Answering every question shows enthusiasm
B|The museum ______ a room full of old toys from the 1900s.|contains|destroys=ruins;forgets=fails to remember;sells=exchanges for money|The museum has that room
M|The volunteers <u>cleaned up</u> the beach after the festival.|tidied|made a big profit;improved behavior;washed oneself|They removed trash
B|The ______ night was so quiet that you could hear the crickets chirping.|still|noisy=loud;stormy=rough with storms;busy=active|Hearing crickets requires quiet
B|Because Leo had a ______ cold, he stayed home from school.|bad|mild=slight;funny=humorous;new=recent|Staying home suggests a serious cold
M|The coach <u>called</u> a time-out to talk to the players.|requested|phoned;named;visited briefly|The coach asked for a time-out
B|The ______ roses in the garden smelled wonderful.|fragrant|odorless=having no smell;fake=artificial;thorny=having thorns|Smelling wonderful means fragrant
B|The students ______ the classroom for the parent visit.|prepared|abandoned=left behind;locked=secured;forgot=failed to remember|Getting ready for visitors
M|The children <u>played</u> in the park until sunset.|had fun|performed music;acted a role;competed against|They enjoyed themselves outside
B|The ______ river overflowed its banks after the heavy rain.|swollen|dry=without water;frozen=turned to ice;dried-up=without water|Overflowing follows rising water
B|The family ______ the holiday by cooking a big dinner together.|celebrated|overlooked=failed to notice;forgot=failed to remember;canceled=called off|A big dinner marks the holiday
M|The bird <u>built</u> a nest in the tall tree.|constructed|had a body type;developed over time;increased steadily|The bird made a nest
B|The ______ path made it easy for wheelchairs to reach the playground.|smooth|rocky=covered with rocks;muddy=full of mud;uneven=not level|Wheelchairs need an even surface
B|The students were ______ by the magician's tricks.|fascinated|bored=uninterested;frightened=scared;annoyed=irritated|Magic tricks hold attention
M|The sun <u>set</u> behind the mountains at seven o'clock.|went down|arranged;fixed firmly;became solid|The sun disappeared below the horizon
B|The ______ lemon made Maya's face pucker.|sour|sweet=sugary;soft=not firm;large=big|Puckering comes from a sour taste
B|The gardener ______ the bushes so they would grow in neat shapes.|trimmed|watered=gave water to;dug=made a hole;planted=put in soil|Neat shapes come from cutting
M|The family <u>spent</u> the weekend at the beach.|passed time|used up money;exhausted energy;paid out|They were at the beach for the weekend
B|The ______ floor of the old house creaked with every step.|wooden|marble=made of stone;carpeted=covered with carpet;concrete=made of cement|Wooden floors creak
B|Because the tickets were ______, the family could afford to take everyone to the show.|inexpensive|overpriced=costing too much;unavailable=not able to be bought;lost=misplaced|Affording tickets for everyone means they cost little
M|The guide <u>pointed out</u> the oldest building in town.|showed|criticized;sharpened a tip;aimed at|The guide drew attention to it
B|The ______ kitten purred in its owner's lap.|contented|angry=upset;frightened=scared;restless=unable to relax|Purring shows happiness
B|The students ______ around the campfire and told stories.|gathered|scattered=spread apart;slept=rested;argued=disagreed|Telling stories together means sitting together
M|The student <u>earned</u> a prize for her science project.|won|received as pay;deserved;gained interest|She got a prize
B|The ______ ice cream melted quickly in the summer heat.|soft|frozen=turned to ice;hard=firm;fake=artificial|Soft ice cream melts fast in heat
B|The city ______ new streetlights to make the park safer at night.|installed|removed=took away;dismantled=took apart;painted=covered with color|Adding lights makes the park safer
M|The children <u>watched</u> the fireworks from the hill.|looked at|guarded;was careful about;kept track of time|They viewed the fireworks
B|The ______ tortoise lived to be more than one hundred years old.|long-lived|short-lived=living briefly;young=not old;tiny=very small|Living over a century means long-lived
B|The teacher ______ the rules of the game before the students began.|explained|overlooked=failed to notice;broke=violated;hid=concealed|Students need to understand rules before playing
M|The team <u>lost</u> the game by a single point.|was defeated in|misplaced;became confused;failed to keep|The team did not win
B|The ______ mountain trail required hikers to use ropes in some places.|steep|flat=level;paved=covered in asphalt;wide=broad|Ropes are needed on steep trails
B|The students ______ the math problem together on the whiteboard.|solved|erased=wiped off;ignored=paid no attention to;copied=reproduced|Working together to find the answer
M|The bakery <u>sells</u> bread, cakes, and cookies.|offers for purchase|persuades;betrays;convinces of an idea|The bakery has items for sale
B|The ______ fog made it hard for drivers to see the road.|thick|thin=not thick;warm=slightly hot;bright=full of light|Poor visibility comes from dense fog
`);
const WE8=L(`
B|The ______ trees in the orchard were heavy with ripe apples.|fruitful|leafless=without leaves;tiny=very small;fallen=lying on the ground|Trees heavy with apples are producing fruit
M|The students <u>drew</u> pictures of their favorite animals.|sketched|pulled along;attracted;took out money|They made drawings
B|Because the library was ______, students could study without distraction.|quiet|noisy=loud;crowded=full of people;closed=not open|Studying without distraction requires silence
B|The ______ puppy learned to sit and stay in just one week.|smart|stubborn=unwilling to change;sleepy=tired;tiny=very small|Learning quickly shows intelligence
M|The family <u>planted</u> a vegetable garden in the backyard.|put in soil to grow|placed firmly in position;hid secretly;started an idea|They started a garden
B|The ______ hikers got lost when they left the marked trail.|inexperienced|well prepared and skilled=ready and capable;careful=cautious;prepared=ready|Leaving the trail and getting lost shows lack of experience
B|The students ______ their voices so they wouldn't disturb the class next door.|lowered|amplified=made louder;lost=no longer had;tested=tried out|Not disturbing others requires quieter voices
M|The river <u>runs</u> past the old mill.|flows|operates;manages;sprints|The river moves past the mill
B|The ______ baby panda climbed slowly up the tree.|clumsy|graceful=elegant;fierce=aggressive;enormous=very large|A baby climbing slowly is awkward
B|The volunteers ______ thousands of sandbags to hold back the rising river.|filled|emptied=made empty;painted=covered with color;sold=exchanged for money|Sandbags must be filled to hold water back
M|The author <u>read</u> a chapter from her new book at the library.|spoke aloud from|understood;interpreted;studied for a degree|She read to the audience
B|The ______ flowers wilted in the hot afternoon sun.|delicate|resilient=able to recover;plastic=made of plastic;frozen=turned to ice|Wilting in the sun shows fragility
B|The city ______ a new law to reduce noise late at night.|passed|broke=violated;forgot=failed to remember;hid=concealed|Reducing noise requires a new rule
M|The cat <u>caught</u> a mouse in the barn.|captured|understood;became infected with;noticed briefly|The cat trapped the mouse
B|The ______ children ran outside when the snow started falling.|excited|frightened=scared;bored=uninterested;tired=sleepy|Running out to the snow shows excitement
B|The teacher ______ the students into groups of four.|divided|ignored=paid no attention to;punished=penalized;lifted=raised|Groups are formed by dividing
M|The sailors <u>spotted</u> a whale near the boat.|saw|marked with dots;lent money;trained by a coach|They noticed the whale
B|The ______ road was closed after the landslide.|damaged|repaired=fixed;brand-new=never used;sunny=bright|A landslide damages roads
B|The students ______ plastic bottles to turn into planters.|collected|broke=damaged;threw away=discarded;painted=covered with color|Gathering bottles for a project
M|The children <u>sang</u> songs around the campfire.|performed vocally|confessed to police;praised highly;made a ringing sound|They sang songs
B|The ______ bread was still warm from the oven.|fresh|stale=old and dry;frozen=turned to ice;moldy=spoiled|Warm from the oven means just baked
B|Because Lina ______ her glasses, she couldn't read the board.|forgot|cleaned=made clean;wore=had on;found=located|Not being able to read means she didn't have them
M|The town <u>hosts</u> a parade every Fourth of July.|holds|large numbers;people who welcome guests;computers on a network|The town puts on the parade
B|The ______ giraffe reached the leaves at the top of the tree.|tall|short=not tall;sleepy=tired;hungry=wanting food|Reaching the top requires height
B|The family ______ the old shed and built a new one.|tore down|repainted=painted again;locked=secured;visited=went to see|Building a new one means removing the old
M|The students <u>filled</u> the jar with marbles.|put enough in to make full|satisfied a need;held a position;completed and shipped an order|The jar became full
B|The ______ lake reflected the mountains like a mirror.|calm|stormy=rough;muddy=full of mud;frozen=turned to ice|A mirror-like surface requires calm water
B|The students ______ the history of their town by interviewing older residents.|researched|ignored=paid no attention to;fabricated=made up falsely;forgot=failed to remember|Interviews are a way to research
M|The dog <u>dug</u> a hole under the fence.|made by removing dirt|enjoyed;understood completely;poked sharply at|The dog created a hole
B|The ______ monkey swung from branch to branch.|nimble|clumsy=awkward;sleepy=tired;heavy=weighing a lot|Swinging easily requires agility
B|Because the bus was ______, the students arrived at school on time.|punctual|overcrowded=too full;crowded=full of people;broken=damaged|Arriving on time requires a bus that is on time
M|The girl <u>kept</u> her promise to help her friend.|fulfilled|stored;continued;raised animals|She did what she promised
B|The ______ market was full of shoppers buying fresh produce.|bustling|deserted=empty of people;quiet=not loud;closed=not open|Full of shoppers means busy
B|The class ______ a letter to the mayor about the broken swings.|wrote|read=looked at words;burned=set on fire;lost=misplaced|Sending concerns requires writing
M|The hikers <u>set out</u> early in the morning.|began their journey|arranged in order;explained something clearly;displayed for sale|They started hiking
B|The ______ snowman melted when the sun came out.|frosty|warm=slightly hot;wooden=made of wood;plastic=made of plastic|A snowman is made of cold snow
B|The kind neighbor ______ to water our plants while we were away.|offered|refused=said no;forgot=failed to remember;complained=expressed unhappiness|Kind neighbors volunteer to help
M|The students <u>formed</u> a club to help save the local pond.|started|shaped clay;developed over time;made up a part of|They created a club
B|The ______ cookies were gone in minutes.|delicious|burnt=overcooked;stale=old and dry;tasteless=without flavor|People eat tasty cookies quickly
B|The children ______ the butterfly as it landed on a flower.|admired|chased away=drove off;stepped on=crushed;painted=covered with color|Watching a butterfly land is enjoyable
M|The mechanic <u>fixed</u> the car's brakes.|repaired|set a date;stared at;arranged dishonestly|The brakes were repaired
B|The ______ squirrel gathered nuts before the snow fell.|busy|lazy=not wanting to work;sleepy=tired;frightened=scared|Gathering before snow shows activity
B|The students ______ the plants' growth in their science journals.|recorded|ignored=paid no attention to;overlooked=failed to notice;painted=covered with color|Journals record observations
M|The bakery <u>runs out of</u> bread by noon on weekends.|uses up all of|escapes from;leaves quickly;forces someone to leave|The bakery has no more bread
B|The children built tall castles on the ______ beach.|sandy|rocky=covered with rocks;frozen=turned to ice;pebbly=covered with small stones|Building castles requires sand
B|Because the game was ______, the fans stayed until the very end.|close|boring=dull;lopsided=one-sided;canceled=called off|A close score keeps fans watching
M|The children <u>hid</u> behind the tree during the game.|concealed themselves|kept secret;covered up a mistake;buried|They stayed out of sight
B|The ______ owl stared down from the barn roof, following every move the mice made.|watchful|sleepy=tired;careless=without care;blindfolded=with eyes covered|Following every move shows close attention
B|The students ______ money for the field trip by selling lemonade.|raised|wasted=used carelessly;lost=misplaced;hid=concealed|Selling lemonade brings in money
M|The wind <u>blew</u> the door open.|pushed with air|spent carelessly;exhaled;ruined a chance|The wind forced the door
B|The painting is so ______ that thousands of people visit the museum just to see it.|famous|unknown=not known;tiny=very small;damaged=harmed|Thousands of visitors show that it is well known
B|The family ______ their dog from the animal shelter.|adopted|returned=brought back;forgot=failed to remember;sold=exchanged for money|Getting a dog from a shelter is adopting
M|The students <u>showed</u> their projects to their parents.|displayed|proved;guided;supervised=watched over|They presented their work
B|Because the candle was ______, it gave off only a little light in the dark room.|tiny|enormous=very large;blazing=burning strongly;brilliant=very bright|Giving little light suggests a small candle
B|The ______ boat was safe to sail even in rough water.|sturdy|leaky=letting water in;flimsy=weak;tiny=very small|Safety in rough water requires strength
`);
const WM=L(`
B|Although the novelist's early stories received little attention, her later work was ______ by critics, who called it among the finest fiction of the decade.|acclaimed|overlooked=ignored;imitated=copied;questioned=doubted|Critics calling it the finest shows high praise, in contrast to the early neglect
M|The city council's new plan aims to <u>address</u> the shortage of affordable housing by converting empty office buildings into apartments.|deal with|deliver a speech to;write a destination on;call someone by a title|The plan tries to solve the shortage
B|Biologist Anita Rao found that the frogs' bright colors serve to ______ predators, warning them that the frogs are poisonous.|deter|attract=draw toward;feed=give food to;imitate=copy|Warning predators away discourages attacks
B|The museum's curators work to ______ the delicate tapestries, keeping them in dim light and carefully controlled humidity.|preserve|discard=throw away;duplicate=copy;auction=sell to the highest bidder|Dim light and controlled humidity protect the tapestries
M|The author's memoir <u>chronicles</u> her childhood in a small fishing village on the coast of Maine.|records in detail|history books;newspaper columns;lasting for a long time|The memoir tells the story of her childhood
B|The architect's design is notably ______: it uses simple shapes, plain materials, and almost no decoration.|understated|ornate=highly decorated;chaotic=disorderly;extravagant=excessive and showy|Simple shapes and no decoration show restraint
B|Because the two species look nearly ______, even experienced birdwatchers have trouble telling them apart.|identical|distinct=clearly different;colorful=bright;unfamiliar=not known|Trouble telling them apart shows they look alike
M|Economist Lena Cho argues that small changes in interest rates can have a <u>marked</u> effect on how much families save.|noticeable|labeled with a sign;targeted for attack;graded by a teacher|The effect is significant
B|The documentary ______ the challenges faced by farmers during the drought, showing failed crops and empty reservoirs.|depicts|ignores=pays no attention to;exaggerates=overstates;predicts=forecasts|Showing crops and reservoirs portrays the challenges
B|The volcano had been ______ for centuries, so the sudden eruption in 2010 surprised local residents.|dormant|active=currently erupting;erupting=actively exploding;tiny=very small|A surprising eruption follows a long inactive period
M|The research team's findings <u>support</u> the idea that the ancient city was abandoned gradually.|provide evidence for|hold up physically from below;pay for;cheer for|The findings back up the idea
B|Rather than ______ the old factory, the city transformed it into a community arts center.|demolish|renovate=repair and update;visit=go see;rent=pay to use|Transforming it is the alternative to tearing it down
B|The poet's language is remarkably ______; she uses only a few words to create vivid images.|economical|extravagant=excessive;confusing=unclear;formal=official|Using few words shows economy
M|The scientist hopes the new vaccine will <u>curb</u> the spread of the disease.|limit|edge of a sidewalk;train a dog;insult harshly|The vaccine should reduce spreading
B|The team's early success was ______: after winning its first five games, it lost the next ten.|short-lived|permanent=lasting forever;predictable=expected;gradual=slow|Losing ten after five wins shows the success didn't last
B|Historians consider the letters a ______ source because they were written by people who witnessed the events firsthand.|valuable|worthless=having no value;fictional=invented;recent=new|Firsthand accounts are highly useful
M|The orchestra's performance of the symphony was <u>faithful</u> to the composer's original score.|accurate|loyal to a friend;religious;trustworthy in duty|The performance closely followed the score
B|Despite the heavy rain, the festival organizers remained ______ that the event would be a success.|optimistic|pessimistic=expecting the worst;angry=upset;silent=without sound|Remaining hopeful despite rain
B|Because the bacteria can survive in extreme heat, scientists describe them as highly ______.|resilient|fragile=easily harmed;vulnerable=easily harmed;ordinary=common|Surviving extreme heat shows toughness
M|The company's new policy will <u>affect</u> how employees schedule their vacations.|influence|pretend;display emotion;move emotionally|The policy changes scheduling
B|The ______ instructions confused many users, who could not figure out how to set up the device.|ambiguous|precise=exact;brief=short;straightforward=clear|Confusing instructions are unclear
B|The painter ______ the landscape in bold, bright colors that seem to glow on the canvas.|rendered|erased=wiped out;purchased=bought;framed=put in a frame|She painted the landscape
M|Marine biologists have <u>documented</u> more than two hundred species of fish living on the reef.|recorded|provided with papers;filmed as a movie;supported with citations|They have identified and recorded species
B|The candidate's speech was ______, moving many listeners to tears.|powerful|forgettable=easily forgotten;brief=short;technical=specialized|Moving people to tears shows emotional force
B|The bridge's design was ______ for its time, using steel cables in ways no one had tried before.|innovative|old-fashioned=out of date;typical=ordinary;simple=easy|Trying something new is innovative
M|The manuscript's <u>fragile</u> pages must be turned with great care.|easily damaged|emotionally sensitive;weak in health;uncertain in agreement|The pages can tear easily
B|The explorer's journal provides a ______ account of the expedition, describing each day's events in detail.|thorough|vague=unclear;fictional=invented;false=untrue|Describing each day in detail is thorough
B|Because the medicine had serious side effects, doctors prescribed it only ______.|sparingly|frequently=often;carelessly=without care;eagerly=enthusiastically|Serious side effects call for limited use
M|The new evidence <u>casts</u> doubt on the long-accepted theory.|causes|shapes molten metal;selects actors for;tosses a fishing line|The evidence creates doubt
B|The ______ of the ancient tools suggests that people lived at the site for thousands of years.|abundance|shortage=lack;color=hue;heaviness=weight|Many tools indicate long occupation
B|The novel's main character is ______, refusing to change her plans even when her friends warn her of danger.|stubborn|flexible=willing to change;forgetful=likely to forget;timid=shy|Refusing to change shows stubbornness
M|The scientist's theory <u>rests</u> on a single experiment that has never been repeated.|depends|relaxes;remains;lies down|The theory is based on that experiment
B|Because the ancient text contains many ______ words, translators often disagree about its meaning.|obscure|familiar=well known;simple=easy;short=brief|Disagreement comes from unclear words
B|The company ______ its plan to build a new factory after residents raised concerns about pollution.|abandoned|announced=made known;celebrated=honored;expanded=enlarged|Residents' concerns led the company to give up the plan
M|The author <u>captures</u> the energy of the crowded city market in vivid detail.|conveys|takes prisoner;wins in a game;seizes control of|The author shows the energy in words
B|The two scientists ______ on the project for years, sharing data and co-authoring papers.|collaborated|quarreled bitterly=argued harshly;argued=disagreed;paused=stopped briefly|Sharing data shows working together
B|Her argument was so ______ that even her critics admitted she had made a strong case.|compelling|weak=not strong;unconvincing=not persuasive;confusing=unclear|Critics admitting a strong case shows persuasiveness
M|The museum's exhibit <u>traces</u> the history of the city from its founding to the present day.|follows the development of|copies by drawing over;finds the source of a call;small amounts|The exhibit follows the history
B|The desert plant's deep roots allow it to ______ water from far below the surface.|draw|pour=let flow out;hide=conceal;freeze=turn to ice|Deep roots pull up water
B|The town's population has remained ______ for decades, neither growing nor shrinking significantly.|stable|volatile=changing rapidly;enormous=very large;mysterious=puzzling|Not changing means stable
M|The engineer <u>tested</u> the bridge's strength by driving heavy trucks across it.|examined|tried to annoy;took an exam;proved to be|She checked the strength
B|The film's slow pace and long silences may ______ viewers who prefer fast-moving action.|frustrate|entertain=amuse;inform=give knowledge;frighten=scare|Viewers wanting action may be annoyed
B|The archaeologists ______ the site with great care to avoid damaging any artifacts.|excavated|abandoned=left;decorated=made attractive;photographed=took pictures of|Digging carefully at a site
M|The poet's work <u>reflects</u> her deep love of the natural world.|shows|throws back light;thinks carefully;brings discredit|Her poems reveal her love of nature
B|The cost of the project was ______ than expected, forcing the city to find additional funding.|higher|lower=less;faster=quicker;simpler=easier|Needing more funding means higher cost
B|The rare bird's song is so ______ that few people have ever heard it.|elusive|common=frequent;loud=noisy;abundant=plentiful|Few people hearing it shows it is hard to find
`);
const WM2=L(`
B|Although the chemist's first experiments failed, she ______, adjusting her methods until she finally produced the compound.|persevered|surrendered=gave up;celebrated=honored;hesitated=paused uncertainly|Adjusting until success shows persistence
M|The historian's book offers a <u>fresh</u> perspective on the causes of the war.|new and original|recently picked;cool and refreshing;rude and impolite|The perspective is original
B|The mayor's proposal was ______ by residents, who packed the town hall to voice their opposition.|criticized|welcomed=greeted gladly;disregarded=ignored;applauded=praised|Voicing opposition shows criticism
B|Sea otters play a ______ role in kelp forests by eating sea urchins that would otherwise destroy the kelp.|vital|minor=small;temporary=short-lived;mysterious=puzzling|Protecting the kelp shows importance
M|The researchers <u>noted</u> a sharp increase in the number of birds nesting on the island.|observed|famous;wrote a short letter;played a musical tone|They saw the increase
B|The author's ______ descriptions of the rain forest make readers feel as though they can hear the birds and smell the flowers.|vivid|dull=boring;brief=short;inaccurate=wrong|Sensory detail is vivid
B|The company's profits have ______ over the past year as more customers choose online shopping.|surged|vanished=disappeared;stalled=stopped progressing;frozen=stopped changing|More customers means rising profits
M|The architect's plan <u>calls for</u> a glass roof over the central courtyard.|requires|shouts loudly for;visits briefly;predicts|The plan includes a glass roof
B|The glacier is ______ at an alarming rate, losing several meters of ice each year.|retreating|advancing=moving forward;freezing=turning to ice;stabilizing=becoming steady|Losing ice means shrinking
B|The ______ crowd fell silent as the pianist began to play.|attentive|distracted=not paying attention;absent=not present;angry=upset|Falling silent shows attention
M|The study <u>challenges</u> the widely held belief that bats are blind.|questions|invites to a contest;demands identification;tests abilities|The study disputes the belief
B|Because the ancient manuscript is so ______, scholars are allowed to examine it only while wearing gloves.|delicate|sturdy=strong;common=ordinary;indestructible=unable to be broken|Gloves protect something easily damaged
B|The politician's speech was deliberately ______, avoiding any clear position on the controversial issue.|vague|precise=exact;passionate=emotional;honest=truthful|Avoiding a clear position means being unclear
M|The novel <u>follows</u> a young woman's journey from a small village to the capital.|tells the story of|comes after in time;obeys;understands|The novel traces her journey
B|Scientists have long ______ about why the ancient city was abandoned, proposing explanations ranging from drought to war.|speculated|agreed=had the same opinion;forgotten=stopped remembering;concluded definitively=decided with certainty|Proposing various explanations shows guessing
B|The museum's new wing has been ______ by visitors for its open, light-filled galleries.|praised|criticized=judged harshly;avoided=stayed away from;rebuilt=constructed again|Light-filled galleries earn approval
M|The species has <u>adapted</u> to life in the cold, dark waters of the deep ocean.|adjusted|rewritten for film;modified a tool;copied|The species changed to survive
B|The engineer's new design is more ______ than the old one, using less fuel to travel the same distance.|efficient|wasteful=using too much;expensive=costly;fragile=easily broken|Less fuel for the same distance means efficiency
B|The chef's dishes are ______, combining flavors from Mexico, Korea, and Italy.|eclectic|traditional=following custom;bland=lacking flavor;simple=basic|Combining different cuisines is eclectic
M|The treaty <u>established</u> a new border between the two nations.|set up|proved true;settled in a place;founded a business|The treaty created the border
B|The researchers were ______ by the results, which contradicted everything they had expected.|surprised|reassured=comforted;bored=uninterested;unaffected=not influenced|Contradicted expectations cause surprise
B|Because the fossil was found in ______ rock, scientists could estimate its age with great precision.|well-dated|unknown=not known;unmeasured=not measured;soft=not hard|Precise age estimates require rock of known age
M|The author's essay <u>touches on</u> the history of the region's railroads.|briefly mentions|physically contacts;arrives at;emotionally moves|The essay refers to the topic briefly
B|The river's water is ______ enough to drink only after it has been boiled.|safe|pure=completely clean;poisonous=toxic;salty=containing salt|Boiling makes it drinkable; before that it isn't safe
B|The candidate's ______ answers left many voters unsure of where she stood on the issues.|evasive|direct=straightforward;honest=truthful;detailed=thorough|Leaving voters unsure shows avoiding answers
M|The study found that the medicine <u>eased</u> symptoms in most patients.|relieved|moved carefully;loosened;made easier to do|The medicine reduced symptoms
B|The artist's early paintings were ______, but her later works became bold and experimental.|conventional|daring=bold;experimental=trying new things;famous=well known|The contrast with "bold and experimental" shows the early work was traditional
B|The documentary ______ interviews with scientists and footage of glaciers to explain climate change.|combines|eliminates=gets rid of;ignores=disregards;hides=conceals|Using both interviews and footage combines them
M|The new law will <u>phase out</u> the use of plastic bags over the next three years.|gradually end|slowly introduce;suddenly ban;plan in stages|The law will eliminate bags over time
B|Although the two poets lived centuries apart, their work shares ______ themes of loss and memory.|common|opposite=contrary;unknown=not known;minor=small|Sharing themes means having them in common
B|The company's founder was known for her ______ approach, making decisions only after careful study.|deliberate|impulsive=acting without thinking;spontaneous=unplanned;random=without plan|Careful study before deciding shows deliberation
M|The scientist's discovery <u>opened</u> a new field of research.|created an opportunity for|unfolded or spread out;began a meeting;unlocked a door with a key|The discovery started a new field
B|The plant's leaves ______ when touched, folding inward within seconds.|react|grow=increase in size;freeze=turn to ice;sing=make music|Folding in response to touch is reacting
B|Because the two sides could not agree, the negotiations reached a ______.|standstill|conclusion=ending;celebration=party;beginning=start|Not agreeing means no progress
M|The author <u>draws</u> on her own experiences as a teacher in her new novel.|uses|sketches;pulls along;attracts|She relies on her experiences
B|The desert's ______ climate makes farming nearly impossible without irrigation.|arid|humid=moist;tropical=hot and rainy;mild=gentle|Farming needing irrigation points to dryness
B|The orchestra's conductor is known for her ______ attention to detail, rehearsing each passage dozens of times.|meticulous|casual=relaxed;occasional=sometimes;limited=restricted|Rehearsing dozens of times shows extreme care
M|The museum's collection <u>spans</u> more than three thousand years of history.|covers|measures with a hand;bridges a river;pairs of animals|The collection includes that range
B|The new policy was ______ at first, but it gradually gained support as residents saw its benefits.|unpopular|celebrated=honored;ignored=unnoticed;secret=hidden|Gaining support later contrasts with initial opposition
B|The scientists ______ the sample under a powerful microscope to identify the bacteria.|examined|discarded=threw away;heated=warmed;painted=covered with color|Identifying requires looking closely
M|The poet's lines <u>echo</u> the rhythms of traditional folk songs.|resemble|repeat a sound back;agree with an opinion;imitate a person|The lines are similar to folk rhythms
B|The hikers were ______ by the sudden storm and had to take shelter in a cave.|caught off guard|well prepared=ready;unaffected by it=not influenced;well rested=having slept enough|A sudden storm surprises hikers
B|The author's argument is ______ by evidence from dozens of historical documents.|supported|contradicted=opposed;replaced=substituted;ignored=disregarded|Evidence backing an argument supports it
M|The bridge's engineers <u>accounted for</u> strong winds when designing the structure.|took into consideration|explained the reason for;made up a proportion of;kept financial records of|They planned for winds
B|Because the village is so ______, supplies must be delivered by helicopter.|remote|crowded=full of people;modern=new;accessible=easy to reach|Helicopter delivery suggests distance from roads
B|The team's ______ effort paid off when they won the national championship.|sustained|brief=short;careless=without care;halfhearted=without enthusiasm|Winning a championship requires continued effort
M|The researcher's notes <u>shed light on</u> how the experiment was conducted.|clarify|remove light from;illuminate a room;lose weight from|The notes help explain the method
`);
const WM3=L(`
B|The ancient irrigation canals were so well built that some are still ______ today, carrying water to farms more than a thousand years later.|functional|decorative=serving only for appearance;abandoned=left empty;hidden=concealed|Still carrying water shows they still work
M|In her study of coastal towns, sociologist Priya Menon found that fishing traditions <u>bind</u> families together across generations.|unite|tie up with rope;require legally;cover a book|Traditions connect families
B|Because the stone carvings have been exposed to wind and rain for centuries, many of their details have been ______.|worn away|restored=repaired;highlighted=emphasized;painted=colored|Wind and rain erode details
B|The novelist is praised for her ______ dialogue, which captures the way real people speak.|natural|stiff=formal and awkward;borrowed=taken from another;minimal=very little|Sounding like real speech is natural
M|The engineers' report <u>raises</u> serious questions about the safety of the old dam.|brings up|lifts physically;increases in amount;rears children|The report introduces questions
B|Researchers ______ that the decline in bee populations is linked to several factors, including disease and habitat loss.|suspect|deny=say is untrue;forget=fail to remember;celebrate=honor|Linking to several factors is a likely but not proven explanation
B|The painter's work was largely ______ during her lifetime; only after her death did critics recognize its importance.|overlooked|admired=respected;copied=imitated;celebrated=honored|Recognition after death implies neglect during life
M|The treaty was meant to <u>settle</u> a long dispute over fishing rights.|resolve|make a home in;sink to the bottom;pay a bill|The treaty ends the dispute
B|Although the plant looks ______, it is actually highly toxic to pets.|harmless|dangerous=risky;colorful=bright;rare=uncommon|"Although" contrasts appearance with toxicity
B|The committee's decision was ______: all twelve members voted in favor of the proposal.|unanimous|divided=split;delayed=postponed;contested=disputed|All members voting yes means full agreement
M|The musician's new album <u>departs</u> from her earlier folk style, featuring electronic beats.|differs|leaves a place;dies;sets off on a trip|The album is different from her old style
B|The forest fire was ______ by dry conditions and strong winds, which helped it spread rapidly.|fueled|prevented=stopped;observed=watched;reported=described|Dry conditions and wind help fire spread
B|The archaeologist argued that the tools were ______ used for farming, not hunting, as earlier scholars had claimed.|primarily|rarely=seldom;never=not ever;accidentally=by chance|Correcting the earlier claim means they were used mainly for farming
M|The company plans to <u>roll out</u> its new software to all customers by the end of the year.|introduce|flatten with a roller;unroll a carpet;leave quickly|The software will be released
B|The hikers' progress was ______ by deep snow, which slowed them to less than a mile an hour.|hindered|aided=helped;measured=found the size of;celebrated=honored|Being slowed means hindered
B|The scientist's hypothesis was ______ when new data showed the opposite of what she had predicted.|undermined|confirmed=proved true;strengthened=made stronger;funded=paid for|Opposite data weakens the hypothesis
M|Critics have <u>hailed</u> the film as one of the most original of the decade.|praised|called out to;come from a place;pelted with ice|Critics praised the film
B|The ______ of rainfall in the region has forced farmers to switch to drought-resistant crops.|scarcity|abundance=large amount;timing=schedule;sound=noise|Drought-resistant crops are needed when rain is scarce
B|The small town's economy is ______ on tourism, so a bad season can cause serious hardship.|dependent|independent=self-sufficient;based=founded;focused=concentrated|A bad season causing hardship shows reliance
M|The author's argument <u>hinges</u> on the claim that ancient people traveled by sea.|depends|swings on a door joint;attaches firmly;turns suddenly|The argument relies on that claim
B|Because the two languages share many words, speakers of one can often ______ the other without formal study.|understand|forget=fail to remember;misinterpret=understand wrongly;invent=create|Shared words help comprehension
B|The mayor's plan received ______ support: some council members approved it, while others had strong reservations.|mixed|unanimous=complete;enthusiastic=eager;secret=hidden|Some for and some against is mixed
M|The new museum's design <u>pays tribute to</u> the region's traditional architecture.|honors|gives money to;taxes;submits to|The design shows respect for tradition
B|The ______ nature of the disease makes it hard to detect, since symptoms appear only after many years.|gradual|sudden=happening quickly;obvious=easy to see;mild=gentle|Symptoms appearing after years shows slow progression
B|The author's prose is ______, filled with long sentences and elaborate descriptions.|ornate|plain=simple;terse=brief;careless=sloppy|Long sentences and elaborate descriptions are ornate
M|The research team hopes to <u>replicate</u> the results of the earlier study.|reproduce|copy a document;fold a fabric;respond to|They want to get the same results
B|The town ______ its historic buildings by passing strict rules about renovations.|protects|demolishes=tears down;ignores=disregards;sells=exchanges for money|Strict renovation rules safeguard buildings
B|The poet's style was ______ by the folk songs she heard as a child.|influenced|unaffected=not changed;replaced=substituted;criticized=judged|Childhood songs shaped her style
M|The company's sales figures <u>point to</u> a growing demand for electric bikes.|indicate|aim a finger at;sharpen;criticize|The figures suggest demand
B|The candidate's ______ rise in the polls surprised analysts who had predicted she would finish last.|rapid|gradual=slow;expected=anticipated;minor=small|Surprising analysts shows a quick rise
B|Because the bridge was ______ designed, it withstood the earthquake with little damage.|robustly|poorly=badly;hastily=quickly and carelessly;carelessly=without care|Withstanding an earthquake requires a strong design
M|The historian's new book <u>sheds</u> new light on the causes of the revolution.|provides|loses hair;sends away;drops leaves|The book offers insight
B|The mountain village's ______ location made it difficult for invaders to reach.|isolated|central=in the middle;accessible=easy to reach;visible=easily seen|Hard to reach means isolated
B|The film's plot is ______, jumping back and forth between three different time periods.|complex|simple=straightforward;predictable=expected;short=brief|Multiple time periods make a plot complex
M|The scientist's data <u>bear out</u> her theory that the birds migrate by starlight.|confirm|carry away;endure patiently;give birth to|The data support the theory
B|The river's ______ current made it too dangerous for the rowing competition.|swift|gentle=soft;shallow=not deep;narrow=not wide|Dangerous for rowing means fast-moving
B|The committee was ______ about approving the budget, asking for more information before voting.|hesitant|confident=sure;certain=sure;silent=quiet|Asking for more information shows hesitation
M|The new evidence <u>strengthens</u> the case for protecting the wetland.|reinforces|makes physically stronger;tightens;intensifies a flavor|The evidence supports the case more
B|The author's ______ tone makes her essay feel like a conversation with a close friend.|informal|formal=official;hostile=unfriendly;technical=specialized|A conversation with a friend is casual
B|The company's profits were ______ by rising fuel prices, which cut deeply into its earnings.|eroded|boosted=increased;doubled=multiplied by two;recorded=noted|Cutting into earnings reduces profits
M|The painting <u>conveys</u> a sense of calm through its soft colors and gentle lines.|communicates|transports goods;transfers property;carries a passenger|The painting expresses calm
B|The new vaccine proved ______ in trials, preventing infection in nearly all participants.|effective|useless=not helpful;risky=dangerous;expensive=costly|Preventing nearly all infections shows success
B|Because the documents were written in code, historians needed years to ______ them.|decipher|destroy=ruin;publish=print;misplace=lose|Understanding coded text requires deciphering
M|The orchestra's new conductor <u>brought</u> fresh energy to the group's performances.|introduced|carried;caused to come;led to a place|The conductor added energy
B|The architect ______ natural light into her designs, using large windows and skylights.|incorporates|deliberately excludes=leaves out on purpose;fears=is afraid of;disregards=ignores|Using windows includes light in the design
B|The two theories are ______: if one is correct, the other must be wrong.|incompatible|identical=the same;similar=alike;complementary=completing each other|One being wrong if the other is right means they can't both be true
M|The storm's strong winds <u>claimed</u> dozens of trees in the park.|destroyed|stated as fact;asked for as owed;took credit for|The winds knocked down trees
`);
const WM4=L(`
B|The novelist's characters are ______ drawn, each with a distinct voice, history, and set of flaws.|richly|thinly=without much detail;hastily=too quickly;rarely=seldom|Distinct voices and histories show depth
M|The council voted to <u>table</u> the proposal until more information was available.|postpone discussion of|set food on;arrange data in columns;present for a vote|The proposal was put off
B|The desert tortoise ______ extreme heat by spending the hottest hours in underground burrows.|avoids|seeks=looks for;enjoys=takes pleasure in;creates=makes|Going underground escapes the heat
B|The scientist's findings were initially met with ______, but later studies confirmed them.|skepticism|enthusiasm=eagerness;indifference=lack of interest;laughter=amusement|"Initially... but later confirmed" shows early doubt
M|The museum's exhibit <u>sheds light on</u> the daily lives of medieval farmers.|helps explain|throws a lamp;lightens in weight;removes darkness physically|The exhibit illuminates daily life
B|The author's account of the voyage is ______ by the ship's log, which records the same events.|corroborated|contradicted=opposed;replaced=substituted;hidden=concealed|A matching record confirms the account
B|The mayor's speech was ______: it lasted only three minutes but covered all the key points.|concise|rambling=long and wandering;vague=unclear;emotional=full of feeling|Short yet complete is concise
M|The engineer's design <u>solves</u> the problem of keeping the bridge cool in summer.|provides an answer to|dissolves in liquid;pays a debt;settles an argument between people|The design fixes the problem
B|Early photographs of the city ______ how much the skyline has changed in a century.|reveal|conceal=hide;exaggerate=overstate;prevent=stop|Comparing photos shows the change
B|The chef's recipes are ______; she often adjusts them based on what ingredients are in season.|flexible|rigid=unchanging;unchanging=constant;ancient=very old|Adjusting recipes shows flexibility
M|The study <u>found</u> that students who slept more performed better on tests.|concluded|located something lost;established a company;melted metal|The study determined this result
B|The documentary's ______ footage of the Arctic shows polar bears hunting on sea ice.|rare|common=ordinary;fake=invented;blurry=unclear|Footage of polar bears hunting is hard to capture
B|Because the bacteria ______ so quickly, a small sample can become millions of cells within a day.|multiply|disappear=vanish;freeze=turn to ice;sleep=rest|Millions from a small sample means rapid reproduction
M|The author <u>weaves</u> together stories from three generations of one family.|combines|makes cloth on a loom;moves in and out of traffic;spins a web|She interlaces the stories
B|The artist's later works are more ______ than her early ones, using only a few colors and simple shapes.|restrained|elaborate=detailed;chaotic=messy;extravagant=excessive|Few colors and simple shapes show restraint
B|The ______ of the study was small, so the researchers cautioned against drawing broad conclusions.|sample|title=name;budget=funding;goal=aim|A small sample size limits conclusions
M|The novel's setting <u>shifts</u> from a crowded city to a quiet farm halfway through the book.|changes|moves furniture;works a shift;changes gears|The setting changes
B|The politician's claims were ______ by fact-checkers, who found them to be false.|refuted|supported=backed up;repeated=said again;praised=commended|Finding them false disproves the claims
B|The orchestra's performance was so ______ that the audience demanded two encores.|captivating|monotonous=boring;unremarkable=ordinary;shaky=unsteady|Demanding encores shows the audience was enthralled
M|The company's new product has <u>met with</u> strong demand from customers.|received|gathered with;encountered by chance;satisfied a requirement|The product has been received well
B|The explorer's maps were ______ for their time, showing coastlines with remarkable precision.|accurate|vague=unclear;colorful=bright;fictional=invented|Remarkable precision means accuracy
B|The scientist ______ her results with a colleague before publishing them.|verified|hid=concealed;lost=misplaced;destroyed=ruined|Checking results before publishing
M|The river's banks have <u>given way</u> after weeks of heavy rain.|collapsed|yielded to traffic;surrendered;allowed someone to pass|The banks fell apart
B|The city's transit system is ______, with buses and trains connecting nearly every neighborhood.|extensive|limited=restricted;outdated=old-fashioned;expensive=costly|Connecting nearly every neighborhood is extensive
B|The writer's ______ humor often hides a serious message about social issues.|playful|bitter=resentful;solemn and grave=serious;forced=unnatural|Humor that hides seriousness is lighthearted on the surface
M|The findings <u>suggest</u> that the two species once shared a common ancestor.|indicate|propose an idea;recommend;hint indirectly|The findings point to this conclusion
B|The mountain's ______ slopes make it a popular destination for experienced climbers.|challenging|gentle=easy;paved=covered in asphalt;unchallenging=easy|Experienced climbers seek difficulty
B|The author's ______ research included years of interviews and thousands of pages of documents.|extensive|brief=short;superficial=shallow;recent=new|Years of interviews shows thoroughness
M|The ancient city's walls <u>withstood</u> centuries of wars and earthquakes.|survived|opposed in an argument;tolerated a person;resisted a temptation|The walls lasted through the damage
B|Because the medicine's effects are ______, patients must take it every day.|temporary|permanent=lasting forever;harmful=damaging;immediate=instant|Taking it daily means the effects wear off
B|The inventor's early designs were ______, but they laid the groundwork for later successes.|flawed|perfect=without faults;famous=well known;secret=hidden|"But laid the groundwork" suggests imperfection
M|The politician sought to <u>court</u> voters in rural areas by promising new roads.|try to win over|hold a trial for;date romantically;play tennis on|She tried to gain voters' support
B|The forest's ______ ecosystem supports thousands of species of plants and animals.|diverse|fragile=easily broken;simple=basic;empty=barren|Thousands of species shows diversity
B|The editor ______ the article, cutting it from three thousand words to one thousand.|condensed|expanded=enlarged;printed=published;published=printed|Cutting length condenses it
M|The museum's new exhibit <u>brings to life</u> the world of ancient Rome.|vividly recreates|gives birth to a child;revives a person;turns on lights|The exhibit makes Rome feel real
B|The team's victory was ______, since its star player had been injured all season.|unexpected|predictable=expected;easy=simple;minor=small|Winning without the star player was surprising
B|The treaty was ______ by both nations, which agreed to its terms after months of talks.|ratified|rejected=refused;forgotten=no longer remembered;hidden=concealed|Agreeing to terms makes it official
M|The poet's work <u>draws</u> heavily on the myths of her homeland.|makes use of|sketches;attracts;pulls a cart|Her poems use those myths
B|The hurricane's ______ winds tore roofs off houses and uprooted trees.|fierce|gentle=soft;warm=slightly hot;variable=changing|Tearing roofs requires powerful winds
B|Because the artifact is so ______, only a few scholars have been allowed to study it.|rare|common=ordinary;heavy=weighing a lot;modern=new|Limited access suggests the item is rare and precious
M|The report <u>outlines</u> a plan to reduce traffic in the downtown area.|describes the main points of|traces the edges of;draws a silhouette around;forms the border of a region|The report sets out the plan
B|The company's ______ growth, from two employees to two thousand in five years, surprised investors.|explosive|modest=small;steady=even;declining=falling|Such rapid growth is explosive
B|The scientist's theory was so ______ that few of her colleagues accepted it at first.|radical|conventional=traditional;simple=easy;popular=widely liked|Rejection at first suggests the idea was extreme
M|The new law is designed to <u>safeguard</u> the privacy of online shoppers.|protect|lock physically;guard a prison;insure|The law keeps privacy safe
B|The ______ of the ancient manuscript was confirmed by chemical tests of its ink.|authenticity|length=how long;fashionableness=trendiness;color=hue|Chemical tests confirm it is genuine
B|The town council ______ funds for a new library after years of requests from residents.|allocated|confiscated=seized;lost=misplaced;borrowed=took temporarily|Providing funds after requests
M|The film's final scene <u>resolves</u> the mystery at the heart of the story.|settles|decides firmly;breaks into parts;passes a motion|The scene answers the mystery
`);
const WH=L(`
B|Many assume that the ornate style of the poet's late work marks a break with her earlier verse. Yet a close reading shows the change was ______: the elaborate imagery of her final collections grows out of techniques she had been refining for decades.|incremental|abrupt=sudden;superficial=shallow;imitative=copying others|Growing out of decades of refinement shows the change was gradual
M|Economist Teresa Alvarado acknowledges that her model of rural labor markets is simplified, but she maintains that its central prediction, that wages rise when young workers leave for cities, is <u>sound</u>.|well founded|audible noise;deep and undisturbed;financially solvent|She defends the prediction as reliable
B|Although the committee's report was presented as a neutral summary of the evidence, critics noted that it ______ studies that challenged the committee's own recommendations, mentioning them only in a brief footnote.|downplayed|fabricated=invented;celebrated=praised;replicated=repeated|Mentioning them only in a footnote minimizes their importance
B|Historian Malik Osei argues that the guild records, long dismissed as dry lists of fees, are in fact ______ sources: they reveal how craftspeople negotiated prices, settled disputes, and trained apprentices.|illuminating|redundant=unnecessary;fraudulent=fake;inaccessible=unreachable|Revealing so much shows the records shed light on guild life
M|The novel's narrator is careful to <u>qualify</u> nearly every claim she makes, adding phrases such as "as far as I can tell" and "perhaps."|limit or soften|be eligible for;certify as competent;describe as|Adding "perhaps" softens claims
B|Some ecologists had predicted that the reintroduced wolves would ______ the elk population, but the elk numbers fell only modestly, as the herds simply changed where they grazed.|decimate|bolster=strengthen;ignore=pay no attention to;relocate=move|The prediction contrasts with a modest drop, so it must have been severe reduction
B|The composer's early critics found her music ______, complaining that its shifting rhythms and unusual harmonies left them unsure of what they were hearing.|disorienting|reassuring and calm=comforting;derivative=unoriginal;monotonous=unchanging|Leaving listeners unsure shows confusion
M|While the senator's speech was praised for its passion, several analysts observed that it was <u>light</u> on specific policy proposals.|lacking in|pale in color;gentle in manner;easy to digest|The speech had few specific proposals
B|The geologist's claim that the canyon formed in a matter of centuries rather than millions of years was initially considered ______, but new dating techniques have lent it some credibility.|implausible|indisputable=undeniable;obvious=clear;trivial=unimportant|Gaining credibility later implies early doubt
B|The archive's collection of letters is vast but ______: many years are missing entirely, and some writers are represented by a single note.|fragmentary|comprehensive=complete;chronological=ordered by time;redundant=repetitive|Missing years show incompleteness
M|The author's portrayal of the fishing village is affectionate but not uncritical; she <u>registers</u> both the community's warmth and its suspicion of outsiders.|notes|enrolls officially;records a reading on a gauge;sends by certified mail|She acknowledges both traits
B|Because the painter often revised her canvases over many years, art historians find it difficult to ______ the works precisely, and estimated dates can vary by a decade or more.|date|sign=put a name on;frame=enclose;restore=repair|Estimated dates varying shows difficulty assigning dates
B|Critics of the new policy argue that its benefits are largely ______: it changes the labels on government forms but does little to alter how agencies actually operate.|cosmetic|substantive=significant;immediate=instant;financial=monetary|Changing labels without altering operations is superficial
M|The researchers caution that their findings are <u>preliminary</u> and should be confirmed by larger studies.|early and not final|introductory before a speech;qualifying for a sports final;coming before a main event|The findings are initial results
B|The biologist's field notes are remarkably ______, recording not only what she saw but the weather, the time, and her own uncertainties about each observation.|meticulous|superficial=shallow;whimsical=playful;secretive=hidden|Recording every detail shows great care
B|The two historians ______ on the causes of the rebellion: one emphasizes economic hardship, while the other stresses religious conflict.|diverge|concur=agree;speculate=guess;equivocate=avoid committing|Emphasizing different causes shows disagreement
M|The playwright's dialogue is spare, and much of the play's meaning <u>lies</u> in what the characters leave unsaid.|is found|tells an untruth;rests flat;is situated geographically|The meaning resides in the silences
B|Though often described as a solitary genius, the inventor in fact relied heavily on a network of assistants, and her notebooks ______ their contributions in detail.|acknowledge|conceal=hide;misrepresent=describe falsely;dismiss=reject|Recording contributions in detail credits them
B|Many readers found the novel's ending ______, since it leaves several central questions unanswered and the fate of the main character unclear.|ambiguous|conclusive=final;predictable=expected;sentimental=overly emotional|Unanswered questions create ambiguity
M|The city's new zoning rules <u>favor</u> small businesses by lowering fees for shops under a certain size.|give an advantage to|like better;do a kindness for;resemble in appearance|The rules benefit small businesses
B|The sociologist's study is ______ in scope, examining just three households over one summer, but its detailed observations have influenced many larger projects.|modest|sweeping=broad;global=worldwide;ambitious=grand|Three households over one summer is a small scope
B|The chemist was known for her ______ approach to experiments: she changed only one variable at a time and repeated every trial at least five times.|methodical|spontaneous=unplanned;impulsive=hasty;intuitive=based on feeling|Changing one variable and repeating trials is systematic
M|Although the treaty was signed in 1850, some of its provisions did not <u>take effect</u> until a decade later.|become active|make an impression;cause a result;remove an impact|The provisions began to apply later
B|The naturalist's description of the orchid was so ______ that later botanists could identify the flower from her notes alone, even without a drawing.|precise|imprecise=inexact;poetic=artistic;brief=short|Identifying from notes alone requires exactness
B|Early reviewers ______ the novel as a simple adventure story, overlooking its careful critique of colonial trade.|dismissed|hailed=praised;translated=put in another language;adapted=changed for film|Overlooking its depth means treating it as unimportant
M|The author's memoir <u>betrays</u> a deep ambivalence about the city she claims to love.|reveals unintentionally|turns traitor against a country;breaks a promise to;deceives a friend|The memoir shows feelings she may not mean to
B|The findings are ______ with earlier research: they confirm that the birds navigate using the Earth's magnetic field.|consistent|inconsistent=contradictory;unrelated=unconnected;competitive=rival|Confirming earlier research shows agreement
B|Because the ancient text was copied by hand many times, scholars must ______ the different versions to reconstruct the original wording.|collate|discard=throw away;memorize=learn by heart;decorate=adorn|Comparing versions to reconstruct requires collating
M|The journalist's report <u>exposed</u> widespread fraud in the city's contracting process.|revealed|left unprotected from weather;showed a photograph to light;introduced to an idea|The report uncovered fraud
B|The philosopher's argument, while elegant, rests on a ______ assumption: that people always act in their own self-interest.|questionable|proven=demonstrated;minor=unimportant;indisputable=undeniable|"While elegant" suggests a weakness
B|The candidate's campaign was ______ by a series of scandals that drew attention away from her policy proposals.|overshadowed|strengthened=made stronger;financed=paid for;organized=arranged|Scandals drawing attention away overshadow the proposals
M|The scientist <u>allows</u> that her model may not apply to tropical forests, where conditions differ greatly.|admits|permits;gives money to;sets aside time|She concedes a limitation
B|The poet ______ conventional rhyme schemes, preferring free verse that follows the rhythms of ordinary speech.|eschews|adopts=takes up;masters=becomes skilled at;invents=creates|Preferring free verse means avoiding rhyme
B|The evidence for the theory is ______: it rests on a single fossil whose age is still disputed.|tenuous|overwhelming=very strong;diverse=varied;recent=new|A single disputed fossil is weak evidence
M|The company's new strategy <u>represents</u> a sharp break from its traditional approach.|constitutes|acts on behalf of;portrays in art;symbolizes a concept|The strategy is a break
B|The author's ______ style, full of short sentences and plain words, makes even complex scientific ideas easy to follow.|lucid|convoluted=complicated;flowery=ornate;obscure=unclear|Easy to follow means clear
B|Although the experiment's results were striking, the researchers remained ______, noting that the sample was small and the findings needed to be replicated.|cautious|elated=overjoyed;dismissive=disregarding;indifferent=uninterested|Noting limitations shows caution
M|The historian's new book <u>complicates</u> the familiar story of the city's founding by highlighting the role of Indigenous traders.|adds complexity to|makes an illness worse;confuses a person;delays a process|The book makes the story less simple
B|The critic described the film as ______, arguing that it merely recycled scenes and characters from earlier movies.|derivative|innovative=new;profound=deep;lavish=expensive|Recycling from earlier films is derivative
B|The treaty's language was deliberately ______, allowing each side to interpret its terms in a way that suited its own interests.|elastic|rigid=strict;hostile=unfriendly;explicit=clear|Allowing different interpretations means flexible
M|The novel's heroine is <u>possessed</u> of a sharp wit that often gets her into trouble.|having|controlled by a spirit;owned as property;obsessed|She has a sharp wit
B|The ecologist argues that the wetland's value has been ______ because its benefits, such as flood control, are hard to measure in dollars.|underestimated|overestimated=valued too highly;quantified precisely=measured exactly;recognized=acknowledged|Hard-to-measure benefits are often undervalued
B|Rather than ______ the dispute, the mediator's proposal only deepened the disagreement between the two sides.|defuse|inflame=worsen;document=record;prolong=extend|"Rather than... only deepened" contrasts with calming the conflict
M|The author's essays <u>trade on</u> her reputation as a fearless critic of the art world.|take advantage of|exchange goods for;buy and sell stocks;do business with|The essays use her reputation
B|The architect's buildings are ______ with their surroundings, using local stone and following the natural contours of the land.|harmonious|incongruous=out of place;indifferent=uncaring;competitive=rivaling|Fitting the land shows harmony
`);
const WH2=L(`
B|The documentary presents the inventor as a lone visionary, but this portrait is ______ at best: her patent filings list more than a dozen collaborators whose work was essential to her devices.|incomplete|accurate=correct;flattering=complimentary;thorough=complete|Leaving out a dozen collaborators makes the portrait partial
M|In her analysis of medieval trade routes, historian Ines Barros <u>credits</u> small coastal towns with a larger role than scholars had previously recognized.|attributes to|deposits money into;believes as true;lists in a film's acknowledgments|She assigns them a larger role
B|The linguist's findings ______ the long-held view that the two languages developed separately; instead, they appear to have borrowed heavily from each other for centuries.|overturn|reinforce=strengthen;restate=repeat;predate=come before|Showing borrowing contradicts the separate-development view
B|Although the economist's forecasts are often ______, her colleagues value her for the clarity with which she explains her reasoning, even when it proves wrong.|mistaken|prescient=foreseeing;unpublished=unreleased;lengthy=long|"Even when it proves wrong" shows forecasts are often incorrect
M|The conductor's interpretation of the symphony was <u>arresting</u>, drawing gasps from an audience that thought it knew the piece well.|striking|detaining by police;stopping a process;seizing property|The performance grabbed attention
B|The ornithologist cautions that her count of the birds is necessarily ______, since many nest in dense forest canopies where they are nearly impossible to see.|approximate|exhaustive=complete;exaggerated=overstated;fabricated=invented|Birds hard to see means the count is an estimate
B|Critics have called the senator's new proposal ______, noting that it adopts nearly every element of a plan she opposed last year.|ironic|original=new;consistent=unchanging;radical=extreme|Adopting a plan she opposed is contrary to expectation
M|Zoologist Femi Adeyemi's research shows that the beetles' bright colors <u>serve</u> as a warning to birds that they taste bitter.|function|wait on tables;work for an employer;spend time in prison|The colors act as a warning
B|The novelist's characters rarely state their feelings directly; instead, their emotions are ______ through gestures, silences, and small choices.|implied|declared=stated;concealed=hidden entirely;exaggerated=overstated|Emotions shown indirectly are implied
B|Because the sculptor worked with materials that decay quickly, such as ice and leaves, her art is inherently ______.|ephemeral|permanent=lasting;monumental=massive;derivative=unoriginal|Decaying materials make art short-lived
M|The committee's findings <u>cast</u> the agency's leadership in an unflattering light.|presented|threw forcefully;formed in a mold;chose actors for|The findings portrayed leadership negatively
B|The museum's decision to return the artifacts was ______ by many scholars, who had long argued that the objects belonged to the communities that made them.|welcomed|lamented=regretted;ignored=disregarded;delayed=postponed|Scholars who argued for return would approve
B|Despite its reputation for ______, the city's transit agency completed the new rail line on time and under budget.|inefficiency|punctuality=being on time;frugality=thrift;transparency=openness|"Despite" contrasts the reputation with on-time, under-budget success
M|The researcher's notes, though written quickly, are <u>telling</u>: they show she doubted her own results long before she published them.|revealing|narrating a story;counting votes;instructing firmly|The notes reveal her doubts
B|The poet's imagery is ______, drawing on astronomy, botany, and the vocabulary of shipbuilding in a single stanza.|eclectic|narrow=limited;conventional=traditional;sparse=thin|Drawing on many fields shows variety
B|The team's results are ______ but not conclusive; more trials are needed before doctors can recommend the treatment.|promising|discouraging=disheartening;definitive=final;fraudulent=fake|"But not conclusive" with hope for more trials suggests encouraging results
M|The new regulations <u>stand to</u> benefit small farmers more than large agricultural companies.|are likely to|are standing upright;tolerate;represent|The regulations will probably benefit farmers
B|The historian argues that the king's reforms were more ______ than revolutionary, refining existing laws rather than replacing them.|evolutionary|revolutionary=completely new;disastrous=terrible;popular=well liked|Refining rather than replacing is gradual change
B|Far from being ______, the desert teems with life: insects, reptiles, and small mammals emerge at night when temperatures drop.|barren|vibrant=lively;humid=moist;crowded=packed|"Far from" contrasts with teeming with life
M|The director's film <u>takes liberties with</u> the historical record, inventing conversations and combining several real people into one character.|departs freely from|frees prisoners from;borrows money from;criticizes harshly|The film alters history
B|The biologist's hypothesis was ______ by the discovery of fossils showing the species existed in Asia long before it appeared in Europe.|vindicated|refuted=disproved;ignored=disregarded;complicated=made harder|Supporting fossils prove her right
B|The economist describes the recent price increases as ______, predicting that they will fade once supply chains recover.|transitory|permanent=lasting;catastrophic=disastrous;unprecedented=never before seen|Fading soon means temporary
M|The author's critique of the museum is <u>pointed</u>, naming specific curators and decisions she believes were mistakes.|sharply direct|having a sharp tip;aimed in a direction;indicated by a finger|The critique is direct and specific
B|The engineer's solution was ______: rather than building an expensive new pump, she simply tilted the existing pipes to let gravity move the water.|ingenious|costly=expensive;reckless=careless;conventional=ordinary|Solving cheaply with gravity is clever
B|The senator's remarks were widely seen as ______, intended to calm tensions between the two parties before the vote.|conciliatory|inflammatory=provocative;evasive=avoiding;sarcastic=mocking|Calming tensions is conciliatory
M|Many of the poet's contemporaries found her work <u>difficult</u>, but later readers came to admire its complexity.|hard to understand|hard to manage as a person;causing hardship;physically demanding|Complexity made the work hard to grasp
B|The anthropologist's account of the festival is ______, describing not only its rituals but also the debates among villagers about how it should be performed.|nuanced|simplistic=oversimplified;biased=one-sided;brief=short|Including debates shows subtlety
B|Because the fossil record for the period is ______, scientists must rely on only a handful of specimens to reconstruct the animals' appearance.|sparse|abundant=plentiful;recent=new;detailed=thorough|A handful of specimens means little evidence
M|The mayor's plan <u>turns on</u> the assumption that new businesses will move into the empty storefronts.|depends on|switches on a device;attacks suddenly;excites|The plan rests on this assumption
B|The author's ______ prose style, with its long, winding sentences and many digressions, demands patience from readers.|meandering|terse=brief;plain=simple;journalistic=factual|Long, winding sentences wander
B|The company's claims about its product's environmental benefits were ______ by independent testers, who found the product produced more waste than competitors.|contradicted|confirmed=proved true;substantiated=supported;anticipated=expected|Finding more waste disproves the claims
M|The treaty's <u>terms</u> required both nations to reduce their armies by half.|conditions|periods of time;words or phrases;relationships between people|The treaty's conditions set the requirements
B|The scientist's ______ manner in public lectures contrasted with her fierce arguments in published papers.|mild|combative=argumentative;theatrical=dramatic;erratic=unpredictable|"Contrasted with her fierce arguments" means gentle
B|The town's historic district has been ______ by decades of careful preservation, and its buildings look much as they did in 1900.|maintained|altered=changed;neglected=ignored;demolished=torn down|Looking as they did shows careful upkeep
M|The author does not so much argue as <u>insinuate</u>, hinting at her conclusions rather than stating them.|suggest indirectly|worm one's way into favor;force in gradually;accuse openly|Hinting is suggesting indirectly
B|The ______ of the ancient city's water system, which delivered fresh water to every neighborhood, continues to impress modern engineers.|sophistication|primitiveness=crudeness;failure=collapse;insignificance=unimportance|Impressing engineers shows the system's complexity
B|Though the painter is now ______, she was virtually unknown during her lifetime, selling only a handful of works.|celebrated|obscure=unknown;forgotten=no longer remembered;controversial=disputed|"Though" contrasts with being unknown
M|The company's founder <u>cultivated</u> an image of humble simplicity, though she was one of the wealthiest people in the country.|deliberately developed|grew crops on;refined one's manners;befriended for advantage|She built up a public image
B|The scientist's theory was initially ______, but it gained acceptance as new data accumulated in its favor.|marginal|mainstream=widely accepted;proven=demonstrated;famous=well known|Gaining acceptance later shows it was at first outside the mainstream
B|The new law's impact has been ______: fewer than one percent of eligible businesses have applied for the tax credit it created.|negligible|substantial=large;immediate=instant;controversial=disputed|Under one percent shows minimal impact
M|The author's account of her travels is <u>colored</u> by her nostalgia for a vanished way of life.|influenced|painted with dyes;blushing;filled with crayon|Nostalgia affects her account
B|The ______ nature of the evidence, much of it based on secondhand reports, led the judge to dismiss the case.|flimsy|compelling=convincing;extensive=broad;technical=specialized|Secondhand evidence is weak
B|The research team's methods were ______, allowing other scientists to repeat the study exactly.|transparent|confidential=secret;sloppy=careless;novel=new|Allowing exact repetition requires openness
M|The novelist's characters are <u>sketched</u> rather than fully developed, leaving readers to imagine much of their inner lives.|outlined briefly|drawn with pencil;planned roughly;acted in a comedy|The characters are lightly described
B|The city's budget surplus proved ______, disappearing within a year as tax revenues fell.|fleeting|durable=long-lasting;enormous=huge;secret=hidden|Disappearing within a year is short-lived
`);
const WH3=L(`
B|Some critics read the memoir as self-serving, but this judgment seems ______: the author repeatedly describes her own mistakes in unflattering detail.|unwarranted|well-founded=reasonable;inevitable=unavoidable;lenient=gentle|Describing her own mistakes undercuts the charge
M|Marine ecologist Hana Kobayashi notes that the coral's recovery, though encouraging, remains <u>fragile</u>: a single warm summer could undo years of growth.|easily reversed|physically brittle;in weak health;delicately made|The recovery could be lost easily
B|The treaty negotiations, once thought hopeless, were ______ by a last-minute compromise on fishing rights.|salvaged|derailed=thrown off track;postponed=delayed;publicized=announced|"Once thought hopeless" followed by compromise means rescued
B|The playwright's early comedies were commercially successful but critically ______, with reviewers calling them shallow and formulaic.|disparaged|acclaimed=praised;overlooked=ignored;imitated=copied|"Shallow and formulaic" shows criticism
M|The sociologist's survey, though large, <u>suffers from</u> a serious flaw: it includes almost no respondents over the age of sixty.|is weakened by|feels pain from;tolerates patiently;is ill with|The flaw weakens the survey
B|The historian warns that the diaries, written decades after the events they describe, should be treated with ______.|caution|reverence=deep respect;indifference=lack of concern;hostility=anger|Late-written diaries may be inaccurate, requiring care
B|The company's new chief executive has been ______ about her plans, offering few details even to members of the board.|reticent|forthcoming=open;enthusiastic=eager;boastful=bragging|Offering few details shows reserve
M|Rather than resolving the debate, the new study <u>reframes</u> it, shifting attention from whether the drug works to whom it works for.|presents differently|puts in a new border;builds again;accuses falsely|The study changes how the debate is posed
B|Because the early settlers kept few written records, historians' understanding of their daily lives is necessarily ______.|speculative|authoritative=reliable;detailed=thorough;biased=one-sided|Few records means understanding relies on guesswork
B|The novelist's ______ attention to the texture of everyday life, from the smell of bread to the sound of rain, gives her stories their power.|scrupulous|perfunctory=careless;intermittent=occasional;reluctant=unwilling|Detailed attention to small things is careful
M|The painter's later work <u>courts</u> controversy, depicting public figures in deliberately unflattering poses.|invites|woos romantically;holds a trial for;plays tennis|The work attracts controversy
B|The scientist's assertion that the comet would be visible to the naked eye proved ______; it was faint even through telescopes.|overly optimistic|prophetically accurate=correctly predicting;modest=humble;exact=precise|Being faint even in telescopes shows the claim was too hopeful
B|The two authors' accounts of the expedition are strikingly ______, differing on the date, the route, and even the number of travelers.|discrepant|consistent=in agreement;similar=alike;anonymous=unnamed|Differing on many points shows inconsistency
M|The senator's vote against the bill was <u>consistent with</u> her long record of opposing new taxes.|in agreement with|regularly repeated;stable in texture;identical to|The vote fits her record
B|The composer ______ folk melodies from her childhood village into her symphonies, transforming them with complex harmonies.|wove|removed=took out;banned=forbade;forgot=failed to remember|Transforming melodies within symphonies means incorporating them
B|The geologist's estimate of the volcano's age was ______ by a new dating method that produced nearly identical results.|corroborated|contradicted=opposed;replaced=substituted;exaggerated=overstated|Nearly identical results confirm the estimate
M|The critic praised the actor's <u>economy</u> of gesture, noting that she conveyed deep emotion with the slightest movement.|efficient restraint|financial system;thrift in spending;cheap class of travel|She used minimal gestures effectively
B|The ancient coins are ______ evidence of trade between the two regions, since they were minted in one and found buried in the other.|tangible|hypothetical=theoretical;misleading=deceptive;anecdotal=based on stories|Physical coins are concrete evidence
B|Although the senator is often described as ______, she has changed her position on several major issues over the past decade.|intransigent|accommodating=willing to adjust;moderate=centrist;popular=well liked|"Although" contrasts the description with changing positions
M|The museum's new director <u>inherits</u> a collection badly in need of conservation.|takes over|receives from a will;is born with a trait;gets by genetics|She takes responsibility for the collection
B|Researchers found that the medicine's benefits were ______ by its side effects, leading them to recommend against its use.|outweighed|enhanced=increased;matched=equaled;overstated=exaggerated|Recommending against use means side effects mattered more
B|The architect's design was ______, combining elements of ancient temples, medieval castles, and modern skyscrapers.|hybrid|uniform=all the same;minimalist=very simple;traditional=customary|Combining different styles is hybrid
M|The journalist's investigation <u>unearthed</u> documents the company had tried to keep hidden.|discovered|dug from the ground;plowed up;exhumed a body|She found the documents
B|The poet's reputation has ______ over the centuries, rising and falling with changing literary tastes.|fluctuated|stagnated=stayed still;vanished=disappeared;solidified=become fixed|Rising and falling shows fluctuation
B|The evidence that the two species interbred is ______, resting on genetic markers found in nearly every modern population.|robust|flimsy=weak;anecdotal=based on stories;recent=new|Markers in nearly every population is strong evidence
M|The author's essay <u>trades</u> the formal tone of her earlier work for a warmer, more personal voice.|exchanges|buys and sells;swaps players;deals in stocks|The essay replaces one tone with another
B|Despite the critics' ______ reviews, the film attracted large audiences and became one of the year's biggest hits.|scathing|favorable=positive;lengthy=long;delayed=late|"Despite" contrasts bad reviews with popular success
B|The anthropologist emphasizes that the village's customs are not ______ but constantly changing in response to new circumstances.|static|dynamic=changing;recent=new;ceremonial=ritual|"Not... but constantly changing" means not unchanging
M|The company's sales figures <u>belie</u> its claim that the product is popular with young consumers.|contradict|tell lies about;lie beneath;imitate|The figures show the claim is false
B|The treaty's ______ clauses, written in dense legal language, have been interpreted differently by each side.|opaque|transparent=clear;brief=short;popular=well liked|Dense language allowing different interpretations is unclear
B|The engineer's proposal was rejected as too ______: it would have required materials that do not yet exist.|speculative|practical=realistic;conservative=cautious;affordable=inexpensive|Materials that don't exist make it theoretical
M|The film's director <u>strips</u> the story of its romantic subplot, focusing entirely on the war.|removes from|undresses;peels paint from;takes away rank|She takes the subplot out
B|The scientist's notebooks, long thought lost, were ______ in a family attic in 2019.|discovered|demolished=torn down;published=printed;forged=faked|Something long lost being found in an attic
B|The author's tone throughout the essay is ______, acknowledging the strengths of opposing views before explaining why she disagrees.|measured|strident=harsh;flippant=unserious;defensive=protective|Acknowledging opposing strengths shows a balanced tone
M|The city's new park has <u>breathed</u> new life into a neighborhood that had been in decline for years.|infused|inhaled and exhaled;whispered;paused to rest|The park revived the neighborhood
B|The biologist argues that the frog's unusual coloring is ______, serving no purpose and arising simply as a side effect of another trait.|incidental|essential=necessary;deliberate=intentional;protective=defensive|Serving no purpose means incidental
B|The mayor's promise to lower taxes while increasing services struck many voters as ______.|implausible|entirely believable=credible;generous=giving;overdue=late|Lowering taxes and increasing services seems unlikely
M|The novel <u>trades in</u> familiar stereotypes, portraying its villains as simple and greedy.|makes use of|exchanges for credit;buys and sells goods;gives up|The novel relies on stereotypes
B|Far from being ______, the professor's lectures were famous for their humor and surprising examples.|dry|engaging=interesting;popular=well liked;memorable=unforgettable|"Far from" contrasts with humorous lectures
B|The ______ of the discovery was not recognized until decades later, when other scientists built on it to develop new medicines.|significance|existence=being;authorship date=when it was written;cost=expense|Later importance means significance
M|The historian's new biography <u>rescues</u> the inventor from obscurity, documenting her many contributions.|restores attention to|saves from physical danger;frees from captivity;recovers a failing business|The biography brings her back into view
B|The senator's speech was notable for its ______: she spoke for only ten minutes but addressed every major issue.|brevity|length=duration;anger=rage;vagueness=unclarity|Ten minutes for every issue is notable brevity
B|The hikers' supplies were ______, so they rationed their food carefully during the final days of the trek.|dwindling|plentiful=abundant;spoiled=rotten;heavy=weighing a lot|Rationing means supplies were running low
`);
const WH4=L(`
B|The sculptor's later works are strikingly ______: after decades of monumental bronze figures, she turned to small, fragile pieces made of paper and wire.|understated|grandiose=grand and showy;conventional=traditional;derivative=unoriginal|Small, fragile pieces after monumental ones are modest
M|Political scientist Omar Haddad argues that local elections <u>furnish</u> a better test of voter attitudes than national ones, since turnout reflects community concerns.|provide|equip with furniture;decorate a room;supply money for|Local elections offer a better test
B|The economist's warnings about the housing market, dismissed as alarmist at the time, now appear ______.|prescient|baseless=unfounded;exaggerated=overstated;irrelevant=unrelated|Warnings that look right in hindsight were foresighted
B|Although the report was commissioned to settle the dispute, its findings were so ______ that both sides claimed it supported their position.|equivocal|decisive=conclusive;technical=specialized;lengthy=long|Both sides claiming support means the findings were unclear
M|The author's argument <u>presupposes</u> that readers share her view of the novel's importance.|assumes in advance|predicts the future;requires as a fee;proposes beforehand|The argument takes agreement for granted
B|The naturalist's descriptions, once admired for their precision, are now known to contain ______ errors, including misidentified species and incorrect measurements.|numerous|negligible=tiny;deliberate=intentional;recent=new|A list of kinds of errors suggests many
B|The museum's curators faced a ______: displaying the fragile manuscript would delight visitors but risk damaging it.|dilemma|consensus=agreement;triumph=success;routine=habit|Two undesirable options form a dilemma
M|The painter's style <u>evolved</u> steadily over her career, moving from realistic landscapes to bold abstraction.|developed gradually|descended from ancestors;changed species;worked out a plan|Her style changed over time
B|The committee's recommendations were ______, requiring no new funding and only minor changes to existing rules.|modest|sweeping=broad;costly=expensive;controversial=disputed|No new funding and minor changes are modest
B|The poet's verse is often described as ______, since its meanings emerge only after repeated readings.|elusive|transparent=clear;trivial=unimportant;repetitive=redundant|Meanings emerging slowly are hard to grasp
M|The candidate <u>parried</u> questions about her finances by shifting the discussion to her opponent's record.|deflected|fenced with swords;trimmed back;agreed with|She turned aside the questions
B|The scientist's discovery, initially met with ______, was eventually recognized as a major breakthrough.|incredulity|admiration=approval;indifference=lack of interest;apathy=indifference|"Eventually recognized" implies early disbelief
B|The city's plan to widen the highway was ______ after residents showed that it would destroy hundreds of homes.|scrapped|expanded=enlarged;accelerated=sped up;celebrated=honored|Showing destruction led to cancellation
M|The documentary <u>glosses over</u> the company's role in polluting the river.|treats superficially|polishes until it shines;explains in notes;translates|The film skips lightly past the issue
B|The novelist's portrait of the town is ______, capturing both its charm and its narrow-mindedness.|balanced|idealized=made perfect;hostile=unfriendly;sketchy=incomplete|Showing both sides is balanced
B|Because the two manuscripts contain nearly identical passages, scholars suspect that one author ______ the other's work.|borrowed from|criticized harshly=judged severely;translated=converted;forgot=failed to remember|Identical passages suggest copying
M|The treaty was intended to <u>cement</u> the alliance between the two nations.|strengthen|pave with concrete;glue together;harden into stone|The treaty solidifies the alliance
B|The scientist ______ her earlier claims after new experiments failed to reproduce her results.|retracted|reaffirmed=stated again;expanded=enlarged;published=printed|Failed reproduction leads to withdrawing claims
B|The senator's ______ remarks, delivered without notes, revealed a deep knowledge of the issue.|impromptu|rehearsed=practiced;written=composed;recorded=taped|Without notes means unplanned
M|The author's letters <u>chart</u> her growing frustration with the publishing industry.|trace|draw a map of;plan a course for;graph data|The letters track her frustration
B|The archaeologists' findings ______ the common assumption that the city was abandoned suddenly; layers of debris show people left over several decades.|challenge|reinforce=strengthen;restate=repeat;anticipate=expect|Evidence of gradual departure contradicts sudden abandonment
B|The orchestra's performance was technically ______ but emotionally flat, according to several critics.|flawless|sloppy=careless;ambitious=bold;brief=short|"But emotionally flat" contrasts with technical perfection
M|The engineer's design <u>accommodates</u> the region's frequent earthquakes by using flexible supports.|allows for|provides lodging for;does a favor for;adjusts one's eyes to|The design is built to handle earthquakes
B|The historian's book is ______ in its research but limited in its conclusions, offering few new ideas.|exhaustive|superficial=shallow;careless=sloppy;brief=short|"But limited in conclusions" contrasts with thorough research
B|The two studies' findings are ______, since one examined urban schools and the other rural ones.|not directly comparable|identical=the same;fundamentally contradictory=completely opposed;fraudulent=fake|Different populations prevent direct comparison
M|The director's new film <u>harks back</u> to the silent comedies of the 1920s.|recalls|listens attentively;returns physically;barks loudly|The film calls to mind older comedies
B|The company's growth has been ______, with profits rising by a small, steady amount every year for two decades.|incremental|precipitous=sudden and steep;erratic=unpredictable;stagnant=unchanging|Small, steady increases are incremental
B|The biologist cautions that the link between the pesticide and the bees' decline, though ______, has not been proven.|suggestive|irrefutable=undeniable;irrelevant=unrelated;fabricated=invented|"Though... not proven" means it hints at a link
M|The novel's heroine <u>chafes</u> against the strict rules of her family's household.|feels irritated by|rubs skin raw;warms by rubbing;wears down gradually|She resents the rules
B|The poet's early work is ______, closely modeled on the verse of her famous teacher.|imitative|innovative=new;radical=extreme;obscure=unknown|Closely modeled on another's verse is imitative
B|The researchers describe the new species as ______, found only in a single valley in the Andes.|endemic|widespread=found everywhere;invasive=spreading harmfully;extinct=gone|Found only in one place means endemic
M|The mayor's reforms <u>met with</u> fierce resistance from the city's largest unions.|encountered|gathered with;fulfilled;joined|The reforms faced resistance
B|The author's critique, though ______, is fair, acknowledging the strengths of the work before addressing its flaws.|severe|lenient=gentle;vague=unclear;brief=short|"Though... is fair" suggests harshness that is balanced
B|The spacecraft's data ______ the theory that the moon once had a magnetic field, showing magnetized rocks on its surface.|support|undermine=weaken;predate=come before;ignore=disregard|Magnetized rocks back the theory
M|The playwright's work <u>defies</u> easy categorization, blending comedy, tragedy, and political satire.|resists|openly disobeys;challenges to a duel;dares|The work can't be easily categorized
B|The journalist's sources were ______, consisting largely of anonymous officials whose claims could not be verified.|dubious|reliable=trustworthy;numerous=many;eminent=distinguished|Unverifiable anonymous claims are questionable
B|The senator's position on the bill remained ______ until the final hours, when she announced her support.|ambiguous|firm=definite;irrelevant=unimportant;unchanged=constant|Announcing at the last minute means her position was unclear
M|The novel <u>renders</u> the bustle of the city in vivid, fast-paced prose.|depicts|gives in return;melts down fat;delivers a verdict|The novel portrays the city
B|The explorer's ______ journals, filled with detailed sketches and measurements, are still consulted by geographers today.|meticulous|slipshod=careless;disorganized=messy;fictional=invented|Detailed sketches show care
B|Although the two painters were often compared, their styles were ______: one favored bright, bold colors, the other muted earth tones.|dissimilar|identical=the same;complementary=completing each other;imitative=copying|Contrasting palettes show difference
M|The committee <u>deferred</u> its decision until the next session.|postponed|showed respect;yielded to another;referred to|The decision was delayed
B|The evidence that the ancient people traded with distant regions is ______: shells from the coast were found in inland graves.|compelling|tenuous=weak;absent=missing;fabricated=invented|Coastal shells inland are strong evidence
B|The author's characters are ______, each torn between loyalty to family and desire for independence.|conflicted|serene=calm;one-dimensional=flat;cheerful=happy|Torn between two desires is conflicted
M|The scientist's model <u>accounts for</u> nearly all of the observed variation in temperature.|explains|makes up a proportion of;keeps financial records for;blames|The model explains the variation
B|The policy's effects were ______: it reduced pollution in the city but increased it in nearby rural areas.|uneven|uniform=the same everywhere;negligible=tiny;permanent=lasting|Different effects in different places is uneven
B|The pianist's technique was ______, allowing her to play even the most difficult passages with apparent ease.|virtuosic|clumsy=awkward;amateurish=unskilled;tentative=hesitant|Playing difficult passages easily shows great skill
M|The historian <u>concedes</u> that her sources are incomplete but argues that her conclusions remain valid.|admits|surrenders a game;grants a right;yields territory|She acknowledges the limitation
B|The museum's new exhibit is ______, inviting visitors to touch the artifacts and try ancient tools.|interactive|unchangeable=fixed;prohibited=forbidden;digital=computer-based|Touching and trying tools is interactive
B|The two versions of the story ______ in several key details, leading scholars to question which is older.|differ|agree=match;overlap=share parts;rhyme=sound alike|Questioning which is older implies differences
M|The company's founder <u>shunned</u> publicity, rarely giving interviews.|avoided|punished;exiled;excluded socially|She stayed away from publicity
B|The treaty's ______ language allowed both governments to claim victory.|vague|precise=exact;harsh=severe;formal=official|Both claiming victory implies unclear wording
`);
const WE9=L(`
B|The ______ kittens tumbled over one another as they chased a ball of yarn.|playful|motionless=not moving;exhausted=very tired;sleeping=at rest|Chasing yarn and tumbling shows playfulness
B|The ______ ice cream truck played a cheerful song as it drove down the street.|noisy|soundless=making no sound;invisible=unable to be seen;abandoned=left empty|Playing a song makes sound
M|The class will <u>break</u> into small groups to discuss the story.|divide|smash into pieces;disobey a rule;tame a horse|The class will split up
B|The farmer ______ the eggs every morning from the henhouse.|collects|scrambles=mixes while cooking;decorates=makes attractive;paints=covers with color|Getting eggs from the henhouse is collecting them
B|The ______ lake froze solid during the coldest week of the year.|shallow|boiling=extremely hot;tropical=hot and humid;steaming=giving off steam|Freezing solid happens easily to shallow water in cold weather
M|The student <u>turned</u> the page to begin the next chapter.|flipped over|became;changed direction;reached an age|She moved to the next page
B|The ______ librarian whispered so she wouldn't disturb the readers.|considerate|thoughtless=not caring;rude=impolite;loud=noisy|Not disturbing others shows consideration
B|The puppy ______ its tail happily when its owner came home.|wagged|hid=concealed;lost=misplaced;bit=chewed|A happy dog moves its tail back and forth
`);
const WM5=L(`
B|The documentary's ______ footage of a volcanic eruption was filmed from a helicopter just a few hundred meters away.|dramatic|tedious=boring;ordinary=common;fabricated=faked|Close footage of an eruption is exciting
M|The author's new novel <u>explores</u> what happens when two families are forced to share a single house.|examines|travels through;searches physically;probes a wound|The novel looks closely at the situation
B|Because the bridge was closed for repairs, commuters had to take a ______ route that added twenty minutes to their trip.|roundabout|direct=straight;shortened=made shorter;familiar=well known|Adding time means a longer, indirect route
`);
const WH5=L(`
B|Although the critic admired the novel's ambition, she found its structure ______, with so many subplots that the central story was often lost.|unwieldy|streamlined=simplified;elegant=graceful;conventional=ordinary|Too many subplots make the structure hard to manage
M|Historian Leila Farouk argues that the reforms, though modest on paper, <u>reshaped</u> daily life in the provinces more than any law of the era.|transformed|molded clay again;redesigned clothing;reorganized a shelf|The reforms changed daily life
B|The ecologist's survey of the island was necessarily ______, since storms cut her visit short after only two days.|cursory|exhaustive=complete;definitive=final;collaborative=done together|A two-day survey is hasty and brief
B|The senator's statement was carefully ______, neither endorsing the bill nor ruling out her support.|noncommittal|emphatic=forceful;unequivocal=clear;enthusiastic=eager|Neither endorsing nor ruling out is noncommittal
M|The architect's plans <u>betray</u> her admiration for the buildings of ancient Rome.|reveal|turn against;break faith with;hand over to enemies|The plans show her admiration
B|The chemist's initial results were ______, so she repeated the experiment with a larger sample before drawing any conclusions.|inconclusive|definitive and final=decisive;fraudulent=fake;unambiguous=clear|Repeating the experiment suggests the results were not decisive
B|Once ______ across the region, the plant is now found only in a few protected valleys.|ubiquitous|unknown=not known;endangered=at risk;invasive=spreading harmfully|"Once... now found only" contrasts with being everywhere
M|The composer's late quartets <u>demand</u> a great deal from performers and listeners alike.|require|order forcefully;ask for payment;claim as a right|The quartets require effort
B|The treaty's critics argued that its protections were largely ______, since it contained no mechanism for enforcement.|symbolic|binding=legally required;practical=useful;permanent=lasting|No enforcement means the protections exist in name only
B|Far from ______ the debate, the new study has only raised more questions about the fossil's age.|settling|prolonging=extending;intensifying=increasing;complicating=making harder|"Far from... only raised more questions" contrasts with resolving
M|The journalist's profile of the inventor is <u>sympathetic</u> without being uncritical.|understanding|feeling pity;agreeing politically;physically related|The profile is kind but fair
B|The ______ of the two paintings' styles led experts to conclude that the same artist made both.|similarity|disparity=difference;obscurity=unknownness;popularity=fame|Concluding the same artist requires likeness
`);
assign([['01de46bb',1],['03f5a9b7',1],['04e4c51d',1],['051d3065',1],['05575bca',1],['0627771e',1],['06b96bfc',1],['080610b4',1],['089b0b41',1],['0afb2ac4',1],['0b0ff29e',1],['0d402146',1],['0ee67e09',1],['0f040c50',1],['10a409bd',1],['1695391a',1],['16f2d678',1],['1ad04ea0',1],['213248f7',1],['21d95d1d',1],['2390e956',1],['2c82068f',1],['3118ca93',1],['31d0bd9a',1],['3566120b',1],['359b891c',1],['3654202f',1],['37219ba2',1],['3ec184af',1],['3f753a8e',1],['410f7886',1],['417f8dfa',1],['428cd2c1',1],['440f3b19',1],['441e2b9e',1],['4480fae9',1],['44cc5f75',1],['45a109a3',1],['47955354',1],['479c7e82',1],['49bbe4d7',1],['4a2b2535',1],['4b8244ca',1],['4d1a9c0d',1],['4e84dce6',1],['5179fd36',1],['52fe862a',1],['53542eb5',1],['5514fd1f',1],['5d2fd27d',1],['5d48f889',1],['5effa190',1],['5fa165f7',1],['5fe53347',1],['6286dd96',1],['62a18353',1],['631a1b64',1],['637d0878',1],['644f59cd',1],['67db36dc',1],['683f66c9',1],['69a6d050',1],['6b92b500',1],['6cf906fc',1],['6d5ddea4',1],['6e3fdd1a',1],['6f91d86b',1],['74ee7737',1],['760ee1db',1],['7794795e',1],['79dec1e1',1],['7a327791',1],['7bb9f322',1],['7d60a322',1],['7d84fe2b',1],['80ebb189',1],['82b7c3b2',1],['83687083',1],['849bf8d7',1],['84a7fbca',1],['84b5125b',1],['84ece3f6',1],['84f9b577',1],['86332cc0',1],['8986f333',1],['8a47383f',1],['8d579825',1],['95f037ad',1],['9671d61d',1],['97ab5669',1],['9b2fbb2e',1],['9ccf463e',1],['9cdcd902',1],['9d73c9eb',1],['9e501aaf',1],['9f72937d',1],['a0777403',1],['a1139ff8',1],['a20b7511',1],['a2835734',1],['a318c1ef',1],['a3761c7e',1],['a49500cc',1],['a4ca92fd',1],['a4f50d30',1],['a7991da1',1],['a9497848',1],['aa7ae735',1],['aad56f2b',1],['afd2a9eb',1],['afd48140',1],['b0ea8c28',1],['b11bb2a3',1],['b4c6cff6',1],['b507f90f',1],['b5898291',1],['b622fb78',1],['b7b6b026',1],['b92c13fa',1],['b93428a6',1],['b940952c',1],['ba974387',1],['bb6c6f42',1],['bc046d81',1],['bcc91b1e',1],['bcd924a5',1],['bdab32fc',1],['c2c26e20',1],['c5dcdc21',1],['ca47273b',1],['cb526866',1],['cebca012',1],['cf9a3f34',1],['d2eb1df1',1],['d4a8f7cb',1],['d5235d39',1],['d529c1ad',1],['d74788e1',1],['d8d1ecaa',1],['d8d33cc5',1],['d91e5499',1],['daaed806',1],['dc0bca21',1],['e1d5d5df',1],['e1e89221',1],['e386a11d',1],['e3f05561',1],['e3ffb854',1],['e41dfaab',1],['e459076b',1],['e5e7f264',1],['e7b709fc',1],['ebe75cf2',1],['edd64a4a',1],['f3fac04f',1],['f6d1f735',1],['f773a56b',1],['f7bf3fbb',1],['f7d58b53',1],['f8ca5766',1],['fa014d2d',1],['fa7a89f1',1],['faa5696c',1],['fce80a36',1],['1107e7dc',2],['113e80b4',2],['1374a9fa',2],['1bf35e4e',2],['1c7fe9be',2],['1fa751f1',2],['1fbf276a',2],['23974d6c',2],['2a6c71a4',2],['2e8ab360',2],['359902ae',2],['35fd0eb4',2],['3bd32343',2],['3f37eb3b',2],['4830ab87',2],['490b205f',2],['4974b053',2],['49d3dc62',2],['5073deeb',2],['54804e10',2],['5a278f24',2],['6a1194e8',2],['6c64a8f3',2],['710799ae',2],['757077f9',2],['7b43c0cc',2],['81a3a607',2],['85083d4d',2],['8634bf4a',2],['86fbc64d',2],['8b46bb51',2],['9107ad5c',2],['94eb800d',2],['995358b4',2],['9aa44886',2],['9c35759f',2],['9e78bc45',2],['ab1bd603',2],['b44066dc',2],['bce627d9',2],['be069e38',2],['be612a26',2],['c14daa3c',2],['c218cd98',2],['c5b1afe5',2],['c843d63c',2],['c977cfcf',2],['cd2ce51f',2],['ce8c03a8',2],['d3104a68',2],['d4e8662d',2],['d7dccee7',2],['dc234d74',2],['dd0aada1',2],['e0656211',2],['e37b9e34',2],['e4f312c5',2],['e56b66e5',2],['e861ebb4',2],['e8c26398',2],['f0be91b2',2],['f4166aae',2],['fdca960a',2],['0462dac3',3],['0e033f9b',3],['0ed8f24f',3],['1063818d',3],['10c236ce',3],['1455b754',3],['15daaded',3],['177ed7dc',3],['1eeb9bb8',3],['22a41819',3],['3021d9ef',3],['3d658a5a',3],['4b54bbf0',3],['4ce8e2fa',3],['4d13a0c0',3],['4fa7e50e',3],['5444db38',3],['571cf537',3],['59526a71',3],['5a97d9cd',3],['5ccbfe22',3],['5dce6cab',3],['5e57efec',3],['6017ae31',3],['6557f7fc',3],['6c086e70',3],['6c9f1727',3],['76e4c51d',3],['79fe7550',3],['7afb470b',3],['7b4dde72',3],['7bc05fa2',3],['7f935017',3],['8003eaa8',3],['83fd3cf4',3],['93665100',3],['98364791',3],['994be036',3],['9b22bf7b',3],['9ff88d6b',3],['a06c434d',3],['a1ff8ce3',3],['a5e747f0',3],['a60b0004',3],['a756aa95',3],['aaa3ee7c',3],['adc8ea28',3],['af4300b0',3],['b35e2fdc',3],['b411eb09',3],['bbb77c84',3],['bce4d106',3],['be94c9fc',3],['d3ca5d59',3],['d5ad34f0',3],['d7807ec8',3],['dba9eaf8',3],['dd19befa',3],['e26d23c4',3],['e35d481c',3],['e7d37666',3],['e8fb0744',3],['f83f0aab',3],['f99847ed',3],['fe0b781f',3]],{1:[...WE,...WE2,...WE3,...WE4,...WE5,...WE6,...WE7,...WE8,...WE9],2:[...WM,...WM2,...WM3,...WM4,...WM5],3:[...WH,...WH2,...WH3,...WH4,...WH5]},make);})();
