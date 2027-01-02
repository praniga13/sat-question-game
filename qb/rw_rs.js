/* Question-bank set: Rhetorical Synthesis (Expression of Ideas).
   Three new questions for each source item, matched to its difficulty.
   Each set: "@ note // note // ..." then lines "goal|sentence|k,m" (k,m: other goals, counted from 0, that the sentence also meets, so it is never a wrong choice for them). Every sentence is accurate to the notes and
   meets exactly one goal; a question uses one goal, and the sentences written for the other goals become its wrong choices. */
(()=>{const{W,add,assign,shuffle}=RX;
const STEM='While researching a topic, a student has taken the following notes:';
const sets=(txt,lvl)=>{const out=[];txt.trim().split(/\n\s*@/).forEach((blk,bi)=>{const ln=blk.replace(/^\s*@?/,'').split('\n').map(x=>x.trim()).filter(Boolean);
 const notes=ln[0].split(' // ');const G=ln.slice(1).map(x=>{const [g,s,c]=x.split('|');if(!s)throw new Error(x);return {g,s,cov:c?c.split(',').map(Number):[]}});
 if(G.length<5)throw new Error('few goals '+ln[0]);
 G.forEach((x,i)=>x.cov.forEach(k=>{if(!(k>=0&&k<G.length&&k!==i))throw new Error('bad cover '+x.s)}));
  G.forEach((x,i)=>{const others=G.filter((y,j)=>j!==i&&!y.cov.includes(i));if(others.length<3||Math.max(...others.map(y=>y.s.length))<x.s.length)return;
  out.push({notes,i,G,bi})})});return out.sort((a,b)=>a.i-b.i||a.bi-b.bi)};
const make=(src,l,it)=>{const {notes,i,G}=it;const x=G[i];
 let others=G.filter((y,j)=>j!==i&&!y.cov.includes(i));const longest=others.reduce((a,b)=>b.s.length>a.s.length?b:a);
 const rest=shuffle(others.filter(y=>y!==longest)).slice(0,2);const D=[longest,...rest];
 const p=STEM+'<br>'+notes.map(n=>'• '+n).join('<br>');
 const q=`The student wants to ${x.g}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`;
 add(src,'Expression of Ideas',l,'Rhetorical Synthesis',p,q,[x.s,...D.map(d=>d.s)],
  W(`The goal is to ${x.g}. This choice does exactly that, using only information from the notes.`,D.map(d=>`This choice is accurate, but it would better serve a different goal (to ${d.g}); it doesn't ${x.g}.`)))};
const RE=sets(`
@ The Harlow Bridge is a covered wooden bridge in Vermont. // It was built in 1868. // It is 120 feet long. // It crosses the Birch River. // It was restored in 2015 by a local historical society.
emphasize when the bridge was built|The Harlow Bridge was built in 1868.
emphasize the bridge's length|The Harlow Bridge is 120 feet long.
identify the river the bridge crosses|The Harlow Bridge crosses the Birch River.
describe the bridge's recent restoration|In 2015, a local historical society restored the Harlow Bridge.
explain what kind of structure the bridge is|The Harlow Bridge is a covered wooden bridge.
identify the state where the bridge is located|The Harlow Bridge is located in the state of Vermont.
@ The gray tree frog lives in forests of eastern North America. // It can change its color from gray to green. // This helps it blend in with tree bark and leaves. // It is about two inches long. // It eats insects such as moths and beetles.
emphasize the frog's size|The gray tree frog is only about two inches long.
explain why the frog's color change is useful|The gray tree frog's ability to change color helps it blend in with bark and leaves.
identify what the frog eats|The gray tree frog eats insects such as moths and beetles.
emphasize where the frog lives|The gray tree frog lives in the forests of eastern North America.
describe the colors the frog can turn|The gray tree frog can change its color from gray to green.
@ Nadia Ferreira is a painter from Lisbon, Portugal. // She paints large murals on the sides of buildings. // Her murals often show birds and flowers. // In 2021, she painted a mural on a school in Porto. // The mural is 40 feet tall.
identify where Ferreira is from|Nadia Ferreira is a painter from Lisbon, Portugal.
describe the subjects of Ferreira's murals|Nadia Ferreira's murals often show birds and flowers.
emphasize the size of the mural in Porto|Ferreira's mural on a school in Porto is 40 feet tall.
specify when Ferreira painted the Porto mural|In 2021, Ferreira painted a mural on a school in Porto.
explain what kind of art Ferreira makes|Ferreira paints large murals on the sides of buildings.
@ The town of Millbrook holds an apple festival every October. // The festival began in 1952. // It features apple pie contests and hayrides. // About 10,000 people attend each year. // Money raised goes to the town library.
emphasize how many people attend the festival|About 10,000 people attend Millbrook's apple festival each year.
explain where the festival's money goes|Money raised at the Millbrook apple festival supports the town library.
identify when the festival first began|Millbrook's apple festival began in 1952.
describe activities at the festival|The Millbrook apple festival features pie contests and hayrides.
specify the month when the festival takes place|Each October, the town of Millbrook holds an apple festival.
@ The Kestrel Observatory is located in the mountains of Chile. // It opened in 2009. // It has a telescope with a mirror 8 meters wide. // Astronomers use it to study distant galaxies. // The dry mountain air makes the sky very clear.
emphasize the size of the observatory's mirror|The Kestrel Observatory's telescope has a mirror 8 meters wide.
explain why the observatory's location is useful|The dry mountain air around the Kestrel Observatory makes the sky very clear.
identify what astronomers study at the observatory|Astronomers at the Kestrel Observatory study distant galaxies.
specify when the observatory opened|The Kestrel Observatory opened in 2009.
identify the country where the observatory is located|The Kestrel Observatory is located in the mountains of Chile.
@ Marco Bellini is a chef in Chicago. // He opened a restaurant called Olive & Thyme in 2018. // The restaurant serves food from southern Italy. // Bellini grows herbs on the restaurant's roof. // The restaurant has 30 tables.
identify the kind of food Bellini's restaurant serves|Olive & Thyme serves food from southern Italy.
emphasize where Bellini grows herbs|Bellini grows herbs on the roof of his restaurant.
specify when Bellini opened his restaurant|Marco Bellini opened Olive & Thyme in 2018.
describe the size of the restaurant|Olive & Thyme, Bellini's restaurant, has 30 tables.
identify the city where Bellini works|Marco Bellini is a chef in Chicago.
@ The emperor penguin is the largest penguin species. // It lives in Antarctica. // It can dive more than 500 meters deep. // Males keep eggs warm on their feet during winter. // Emperor penguins can weigh up to 40 kilograms.
emphasize how deep the emperor penguin can dive|The emperor penguin can dive more than 500 meters deep.
explain how males care for eggs|Male emperor penguins keep eggs warm on their feet during winter.
identify where the emperor penguin lives|The emperor penguin lives in Antarctica.
emphasize the emperor penguin's weight|Emperor penguins can weigh up to 40 kilograms.
compare the emperor penguin's size to that of other penguins|The emperor penguin is the largest of all penguin species.
@ The Riverside Community Garden opened in 2016. // It has 45 garden plots. // Local families grow vegetables there. // A retired teacher named Gloria Diaz started the garden. // The garden donates extra food to a nearby shelter.
identify who started the garden|A retired teacher named Gloria Diaz started the Riverside Community Garden.
emphasize the number of garden plots|The Riverside Community Garden has 45 garden plots.
explain what happens to extra food|The Riverside Community Garden donates extra food to a nearby shelter.
specify when the garden opened|The Riverside Community Garden opened in 2016.
describe what families grow in the garden|Local families grow vegetables at the Riverside Community Garden.
@ The novel The Salt Road was written by Amara Osei. // It was published in 2020. // It tells the story of a girl who travels across the Sahara. // The novel won a national book award. // It has been translated into 12 languages.
identify the author of the novel|The Salt Road was written by Amara Osei.
emphasize the novel's international reach|The Salt Road has been translated into 12 languages.
describe the novel's plot|The Salt Road follows a girl who travels across the Sahara.
emphasize an honor the novel received|Amara Osei's The Salt Road won a national book award.
specify when the novel was published|Amara Osei's novel The Salt Road was published in 2020.
@ Lake Serrano is a lake in Argentina. // It is surrounded by snow-covered mountains. // Its water is bright blue. // The lake is 14 kilometers long. // Many visitors come to kayak on the lake.
emphasize the color of the lake's water|The water of Lake Serrano is bright blue.
identify an activity visitors enjoy at the lake|Many visitors come to Lake Serrano to kayak.
describe the lake's surroundings|Lake Serrano is surrounded by snow-covered mountains.
emphasize the lake's length|Lake Serrano is 14 kilometers long.
identify the country where the lake is located|Lake Serrano is a lake in Argentina.
@ The Fenwick Public Library opened in 1910. // It was designed by architect Ruth Calder. // The library has more than 80,000 books. // It offers free coding classes for teens. // In 2019, it added a recording studio.
identify who designed the library|The Fenwick Public Library was designed by architect Ruth Calder.
emphasize the size of the library's collection|The Fenwick Public Library has more than 80,000 books.
describe a program the library offers teens|The Fenwick Public Library offers free coding classes for teens.
explain what the library added in 2019|In 2019, the Fenwick Public Library added a recording studio.
specify when the library opened|The Fenwick Public Library opened in 1910.
@ Sea otters live along the coast of the northern Pacific Ocean. // They use rocks as tools to crack open shellfish. // They have the thickest fur of any animal. // Sea otters often float on their backs. // They sometimes hold hands while sleeping so they don't drift apart.
explain how sea otters use tools|Sea otters use rocks as tools to crack open shellfish.
emphasize the thickness of sea otters' fur|Sea otters have the thickest fur of any animal.
explain why sea otters hold hands while sleeping|Sea otters sometimes hold hands while sleeping so they don't drift apart.
identify where sea otters live|Sea otters live along the coast of the northern Pacific Ocean.
describe a common position of sea otters in the water|Sea otters often float on their backs.
@ Keiko Tanaka is a violinist from Osaka, Japan. // She began playing the violin at age four. // She has performed with orchestras in 20 countries. // In 2022, she released an album of folk songs. // She teaches music to children on weekends.
identify when Tanaka began playing the violin|Keiko Tanaka began playing the violin at age four.
emphasize how widely Tanaka has performed|Keiko Tanaka has performed with orchestras in 20 countries.
describe Tanaka's 2022 album|In 2022, Tanaka released an album of folk songs.
explain what Tanaka does on weekends|On weekends, Keiko Tanaka teaches music to children.
identify where Tanaka is from|Keiko Tanaka is a violinist from Osaka, Japan.
@ The Oakdale Marathon takes place every April. // The race is 26.2 miles long. // It began in 1985. // About 5,000 runners take part. // The course passes through three parks.
emphasize the number of runners in the race|About 5,000 runners take part in the Oakdale Marathon.
describe the race's course|The Oakdale Marathon course passes through three parks.
specify when the race began|The Oakdale Marathon began in 1985.
identify the month of the race|The Oakdale Marathon takes place every April.
emphasize the length of the race|The Oakdale Marathon is 26.2 miles long.

@ The Cedar Hollow Zoo opened a new red panda habitat in 2023. // The habitat has tall trees for climbing. // Two red pandas named Miso and Tofu live there. // Red pandas are native to the Himalayas. // They eat mostly bamboo.
identify the names of the red pandas|Two red pandas named Miso and Tofu live in the new habitat.
emphasize a feature of the habitat|The red panda habitat has tall trees for climbing.
specify when the habitat opened|The Cedar Hollow Zoo opened its red panda habitat in 2023.
explain what red pandas eat|Red pandas eat mostly bamboo.
identify the region where red pandas are native|Red pandas are native to the Himalayas.
@ Diego Ramos is a photographer from Mexico City. // He photographs storms and lightning. // He has been taking photos for 15 years. // His work appeared in a science magazine in 2021. // He uses a camera that can take 20 pictures per second.
identify what Ramos photographs|Diego Ramos photographs storms and lightning.
emphasize how long Ramos has been a photographer|Diego Ramos has been taking photos for 15 years.
describe the camera Ramos uses|Ramos uses a camera that can take 20 pictures per second.
identify where Ramos's work was published in 2021|In 2021, Ramos's work appeared in a science magazine.
identify the city Ramos is from|Diego Ramos is a photographer from Mexico City.
@ The Great Lakes are five large lakes in North America. // Lake Superior is the largest of the five. // Lake Ontario is the smallest. // Together, the lakes hold about one-fifth of the world's fresh surface water. // They are shared by the United States and Canada.
identify the largest of the Great Lakes|Lake Superior is the largest of the five Great Lakes.
identify the smallest of the Great Lakes|Lake Ontario is the smallest of the five Great Lakes.
emphasize how much water the lakes hold|The Great Lakes hold about one-fifth of the world's fresh surface water.
identify the countries that share the lakes|The Great Lakes are shared by the United States and Canada.
explain how many lakes make up the Great Lakes|The Great Lakes are a group of five large lakes.
@ Priya Shah is a high school student in Texas. // She built a robot that sorts recycling. // The robot uses a camera to identify plastic, glass, and metal. // It won first place at a state science fair in 2023. // Shah plans to study engineering in college.
describe what Shah's robot does|Priya Shah built a robot that sorts recycling.
explain how the robot identifies materials|Shah's robot uses a camera to identify plastic, glass, and metal.
emphasize an award the robot won|Shah's robot won first place at a state science fair in 2023.
identify Shah's plans for college|Priya Shah plans to study engineering in college.
identify the state where Shah lives|Priya Shah is a high school student in Texas.
@ The Ellory Theater is in Boston. // It opened in 1925. // It has 900 seats. // It shows classic films every Friday night. // The theater's ceiling is painted with stars.
emphasize the number of seats in the theater|The Ellory Theater has 900 seats.
describe the theater's ceiling|The Ellory Theater's ceiling is painted with stars.
identify what the theater shows on Friday nights|The Ellory Theater shows classic films every Friday night.
specify when the theater opened|The Ellory Theater opened in 1925.
identify the city where the theater is located|The Ellory Theater is located in Boston.
@ The hummingbird is one of the smallest birds in the world. // It can flap its wings up to 80 times per second. // It is the only bird that can fly backward. // It feeds on nectar from flowers. // Its heart can beat more than 1,000 times per minute.
emphasize how fast the hummingbird flaps its wings|A hummingbird can flap its wings up to 80 times per second.
identify a unique flying ability of the hummingbird|The hummingbird is the only bird that can fly backward.
explain what the hummingbird eats|The hummingbird feeds on nectar from flowers.
emphasize the hummingbird's heart rate|A hummingbird's heart can beat more than 1,000 times per minute.
emphasize the hummingbird's small size|The hummingbird is one of the smallest birds in the world.
@ Tomas Lindqvist is a baker in Stockholm, Sweden. // He is known for his cardamom buns. // He opened his bakery in 2012. // The bakery sells about 600 buns every day. // Lindqvist uses flour from a nearby mill.
identify what Lindqvist is known for baking|Tomas Lindqvist is known for his cardamom buns.
emphasize how many buns the bakery sells|Lindqvist's bakery sells about 600 buns every day.
explain where Lindqvist gets his flour|Lindqvist uses flour from a nearby mill.
specify when Lindqvist opened his bakery|Tomas Lindqvist opened his bakery in 2012.
identify the city where Lindqvist works|Tomas Lindqvist is a baker in Stockholm, Sweden.
@ The Sonoran Desert covers parts of Arizona, California, and Mexico. // It is home to the saguaro cactus. // Saguaros can grow more than 40 feet tall. // A saguaro may live for 150 years or more. // Summer temperatures in the desert often reach 110 degrees Fahrenheit.
identify a plant that grows in the Sonoran Desert|The Sonoran Desert is home to the saguaro cactus.
emphasize how tall saguaros can grow|Saguaros can grow more than 40 feet tall.
emphasize how long saguaros can live|A saguaro may live for 150 years or more.
describe summer temperatures in the desert|Summer temperatures in the Sonoran Desert often reach 110 degrees.
identify the places the desert covers|The Sonoran Desert covers parts of Arizona, California, and Mexico.
@ The Maple Street Band is a school band in Ohio. // It has 65 members. // The band practices three times a week. // In 2022, it marched in a parade in New York City. // The band's director is Samuel Okafor.
emphasize the size of the band|The Maple Street Band has 65 members.
identify the band's director|The band's director is Samuel Okafor.
describe how often the band practices|The Maple Street Band practices three times a week.
identify a notable event in which the band took part|In 2022, the band marched in a parade in New York City.
identify the state where the band is located|The Maple Street Band is a school band in Ohio.
@ Iceland has more than 100 volcanoes. // About 30 of them are active. // Hot water from underground heats many homes. // Iceland is located in the North Atlantic Ocean. // Its capital city is Reykjavik.
emphasize how many volcanoes Iceland has|Iceland has more than 100 volcanoes.
identify how many of Iceland's volcanoes are active|About 30 of Iceland's volcanoes are active.
explain how many homes in Iceland get their heat|Many homes in Iceland are heated by hot water from underground.
identify Iceland's capital city|Reykjavik is the capital city of Iceland.
identify where Iceland is located|Iceland is located in the North Atlantic Ocean.
@ Lena Park is a librarian in Seattle. // She started a reading program for young children. // The program meets every Saturday morning. // More than 200 children have joined. // Children who read 20 books earn a free backpack.
identify who started the reading program|A Seattle librarian named Lena Park started the reading program.
emphasize how many children have joined the program|More than 200 children have joined the reading program.
describe a reward the program offers|Children who read 20 books earn a free backpack.
specify when the program meets|The reading program meets every Saturday morning.
identify the age group the program serves|Lena Park's reading program is for young children.
@ The Arroyo Dam was completed in 1961. // It is 600 feet tall. // It stores water for three nearby cities. // It also produces electricity. // A lake formed behind the dam is popular with boaters.
emphasize the height of the dam|The Arroyo Dam is 600 feet tall.
specify when the dam was completed|The Arroyo Dam was completed in 1961.
explain a purpose of the dam besides storing water|The Arroyo Dam also produces electricity.
describe a recreational use of the lake behind the dam|The lake behind the Arroyo Dam is popular with boaters.
identify how many cities rely on the dam for water|The Arroyo Dam stores water for three nearby cities.
@ Rosa Medina is a firefighter in Denver. // She has worked as a firefighter for 12 years. // She trains new firefighters. // In 2020, she received an award for bravery. // She also visits schools to teach fire safety.
emphasize how long Medina has been a firefighter|Rosa Medina has worked as a firefighter for 12 years.
describe an award Medina received|In 2020, Rosa Medina received an award for bravery.
explain what Medina teaches at schools|Rosa Medina visits schools to teach fire safety.
identify Medina's role with new firefighters|Rosa Medina trains new firefighters.
identify the city where Medina works|Rosa Medina is a firefighter in Denver.
@ The monarch butterfly is known for its orange and black wings. // Each fall, monarchs migrate from Canada to Mexico. // The trip can be 3,000 miles long. // Monarch caterpillars eat only milkweed plants. // Monarchs spend the winter in forests in central Mexico.
describe the monarch's wings|The monarch butterfly has orange and black wings.
emphasize the length of the monarch's migration|The monarch's migration can be 3,000 miles long.
explain what monarch caterpillars eat|Monarch caterpillars eat only milkweed plants.
identify where monarchs spend the winter|Monarchs spend the winter in forests in central Mexico.
specify the season when monarchs migrate|Monarchs migrate south from Canada each fall.
@ The Blue Ridge Parkway is a scenic road in the eastern United States. // It is 469 miles long. // It passes through Virginia and North Carolina. // It was built between 1935 and 1987. // The road has no stoplights.
emphasize the road's length|The Blue Ridge Parkway is 469 miles long.
identify the states the road passes through|The Blue Ridge Parkway passes through Virginia and North Carolina.
specify when the road was built|The Blue Ridge Parkway was built between 1935 and 1987.
describe an unusual feature of the road|The Blue Ridge Parkway has no stoplights.
explain what kind of road the parkway is|The Blue Ridge Parkway is a scenic road.
@ Amir Haddad owns a bicycle repair shop in Toronto. // He opened the shop in 2010. // He repairs about 40 bikes each week. // He teaches free repair classes on Sundays. // He also donates fixed bikes to students.
emphasize how many bikes Haddad repairs|Amir Haddad repairs about 40 bikes each week.
describe the classes Haddad teaches|Haddad teaches free bike repair classes on Sundays.
explain what Haddad does for students|Amir Haddad donates fixed bikes to students.
specify when Haddad opened his shop|Amir Haddad opened his bicycle repair shop in 2010.
identify the city where Haddad's shop is located|Amir Haddad's bicycle repair shop is in Toronto.
@ The giant sequoia is a tree that grows in California. // It is one of the largest trees on Earth. // Some giant sequoias are more than 3,000 years old. // Their bark can be two feet thick. // The thick bark helps protect the trees from fire.
emphasize the age of some giant sequoias|Some giant sequoias are more than 3,000 years old.
describe the thickness of the sequoia's bark|The bark of a giant sequoia can be two feet thick.
explain how the bark helps the tree|The giant sequoia's thick bark helps protect it from fire.
identify where giant sequoias grow|Giant sequoias grow in California.
emphasize the size of the giant sequoia|The giant sequoia is one of the largest trees on Earth.
@ The Harmon Science Museum is in Pittsburgh. // It has a planetarium that seats 150 people. // Its most popular exhibit is a model of a human heart that visitors can walk through. // The museum opened in 1991. // About 300,000 people visit each year.
describe the museum's most popular exhibit|The museum's most popular exhibit is a walk-through model of a human heart.
emphasize the number of yearly visitors|About 300,000 people visit the Harmon Science Museum each year.
describe the museum's planetarium|The Harmon Science Museum's planetarium seats 150 people.
specify when the museum opened|The Harmon Science Museum opened in 1991.
identify the city where the museum is located|The Harmon Science Museum is in Pittsburgh.
`,1);
const RM=sets(`
@ Many desert beetles survive with very little water. // A research team led by Ayesha Kamal wanted to learn how one species, the fog beetle, collects water. // The team filmed the beetles on foggy mornings. // They found that the beetles tilt their bodies into the wind. // Fog droplets collect on the beetles' backs and roll down into their mouths.
present the aim of the research study|Kamal's team wanted to learn how the fog beetle collects water.
describe the method the researchers used|Kamal's team filmed fog beetles on foggy mornings.
present the study's main finding|Kamal's team found that fog beetles tilt into the wind so fog droplets roll from their backs into their mouths.|3
explain how water reaches the beetles' mouths|Fog droplets collect on the beetles' backs and then roll down into their mouths.
provide background on the challenge the beetles face|Like many desert beetles, the fog beetle must survive with very little water.
identify the leader of the research team|The research team that studied the fog beetle was led by Ayesha Kamal.
@ The Kantor Glacier is in Alaska. // In 1950, the glacier was 12 miles long. // In 2020, it was 8 miles long. // Scientists think warmer temperatures caused the change. // The glacier feeds a river used by local salmon.
emphasize how much the glacier has shrunk|Between 1950 and 2020, the Kantor Glacier shrank from 12 miles long to 8 miles long.|3,5
present a possible cause of the change|Scientists think warmer temperatures caused the Kantor Glacier to shrink.
explain why the glacier matters to local wildlife|The Kantor Glacier feeds a river used by local salmon.
give the glacier's length in 1950|In 1950, the Kantor Glacier was 12 miles long.
identify where the glacier is located|The Kantor Glacier is located in Alaska.
give the glacier's most recent length|In 2020, the Kantor Glacier was 8 miles long.
@ Two poets, Elena Voss and Samuel Adair, wrote about the sea. // Voss lived in a fishing village in Norway. // Adair lived in a city in Ohio and never saw the ocean. // Voss's poems describe storms she witnessed. // Adair's poems describe the sea as he imagined it from books.
emphasize a difference between the two poets' experiences of the sea|Voss wrote about storms she witnessed, while Adair, who never saw the ocean, wrote about the sea as he imagined it.|3,5
emphasize a similarity between the two poets|Both Elena Voss and Samuel Adair wrote poems about the sea.
identify where Voss lived|Elena Voss lived in a fishing village in Norway.
explain the source of Adair's images of the sea|Samuel Adair's poems describe the sea as he imagined it from books he read.
identify where Adair lived|Samuel Adair lived in a city in Ohio.
describe the subject of Voss's poems|Elena Voss's poems describe storms she witnessed.
@ Octopuses can change the color of their skin. // Biologist Tomas Reyes studied how octopuses use this ability. // He recorded 300 hours of video of octopuses in the wild. // He found that octopuses often turn dark when they feel threatened. // They turn pale when they are calm.
present the aim of Reyes's study|Reyes studied how octopuses use their ability to change color.
describe Reyes's method|Reyes recorded 300 hours of video of octopuses in the wild.
present a finding about threatened octopuses|Reyes found that octopuses often turn dark when they feel threatened.
contrast how octopuses look when threatened and when calm|Octopuses often turn dark when threatened but pale when calm.|2
provide general background about octopuses|Octopuses can change the color of their skin.
@ The Lumen Bridge in Rotterdam opened in 2018. // It is lit with 20,000 LED lights. // The lights change color based on the weather. // The bridge was designed by architect Hana Vos. // It is used by about 8,000 cyclists each day.
emphasize a unique feature of the bridge's lights|The Lumen Bridge's lights change color based on the weather.
identify the bridge's designer|The Lumen Bridge was designed by architect Hana Vos.
emphasize how heavily the bridge is used|About 8,000 cyclists cross the Lumen Bridge each day.
specify the number of lights on the bridge|The Lumen Bridge is lit with 20,000 LED lights.
introduce the bridge to an audience unfamiliar with it|The Lumen Bridge, which opened in Rotterdam in 2018, is lit with thousands of LED lights.|5
identify when the bridge opened|The Lumen Bridge opened in 2018.
@ Sunflowers and tulips are both popular garden flowers. // Sunflowers bloom in late summer. // Tulips bloom in early spring. // Sunflowers grow from seeds. // Tulips grow from bulbs.
emphasize a difference in when the flowers bloom|Sunflowers bloom in late summer, while tulips bloom in early spring.|3
emphasize a difference in how the flowers grow|Sunflowers grow from seeds, whereas tulips grow from bulbs.|4
emphasize a similarity between the two flowers|Sunflowers and tulips are both popular garden flowers.
specify when tulips bloom|Tulips bloom in early spring.
specify what sunflowers grow from|Sunflowers grow from seeds.
@ Historian Grace Obi studied letters written by sailors in the 1800s. // She read more than 2,000 letters. // Most letters were written to family members. // Many sailors described missing home-cooked food. // Obi published her findings in a 2021 book called Letters from the Deck.
present the topic of Obi's research|Historian Grace Obi studied letters written by sailors in the 1800s.
emphasize the scale of Obi's research|Obi read more than 2,000 letters written by sailors.
present a common theme Obi found in the letters|Obi found that many sailors described missing home-cooked food.
identify the title of Obi's book|Obi published her findings in a 2021 book called Letters from the Deck.
identify whom most of the letters were written to|Most of the sailors' letters Obi studied were written to family members.
@ The city of Ashford planted 5,000 trees in 2015. // Before the planting, summer temperatures downtown averaged 95 degrees. // By 2022, downtown summer temperatures averaged 91 degrees. // City officials credit the trees' shade for the change. // Ashford plans to plant 3,000 more trees.
emphasize the effect of the tree planting|After Ashford planted 5,000 trees, downtown summer temperatures fell from an average of 95 degrees to 91 degrees.|3,4
present the city's future plans|Ashford plans to plant 3,000 more trees.
explain why officials think temperatures dropped|City officials credit the trees' shade for lowering Ashford's downtown temperatures.
specify how many trees were planted in 2015|In 2015, the city of Ashford planted 5,000 trees.
give the average summer temperature before the planting|Before the planting, summer temperatures in downtown Ashford averaged 95 degrees.
@ Chess and Go are both ancient strategy games. // Chess is played on a board with 64 squares. // Go is played on a board with 361 points. // In chess, players try to trap the opposing king. // In Go, players try to surround more territory than their opponent.
emphasize a difference in the games' boards|A chess board has 64 squares, while a Go board has 361 points.
emphasize a difference in the games' goals|In chess, players try to trap the opposing king, whereas in Go they try to surround more territory.|3,4
emphasize a similarity between the games|Chess and Go are both ancient strategy games.
explain the goal of chess|In chess, players try to trap the opposing king.
explain the goal of Go|In Go, players try to surround more territory than their opponent.
@ Ecologist Nia Brooks wanted to know whether bats help farmers. // She studied cornfields in Illinois. // She covered some plants with nets to keep bats away. // Plants without nets had 60 percent fewer insect pests. // Brooks concluded that bats protect crops by eating insects.
present the question Brooks investigated|Nia Brooks wanted to know whether bats help farmers.
describe Brooks's method|Brooks covered some corn plants with nets to keep bats away.
present Brooks's conclusion|Brooks concluded that bats protect crops by eating insects.
present the data that support Brooks's conclusion|Corn plants that bats could reach had 60 percent fewer insect pests than plants covered with nets.|1
identify where Brooks conducted her study|Brooks conducted her study in cornfields in Illinois.
@ The Pell Company makes backpacks. // In 2019, the company switched to fabric made from recycled bottles. // Each backpack uses about 20 bottles. // The company has sold 500,000 recycled backpacks. // It plans to use only recycled fabric by 2026.
emphasize the environmental impact of the company's sales|By selling 500,000 backpacks that each use about 20 recycled bottles, the Pell Company has reused millions of bottles.|3
present the company's future goal|The Pell Company plans to use only recycled fabric by 2026.
specify when the company began using recycled fabric|The Pell Company switched to recycled fabric in 2019.
explain what the recycled fabric is made from|The Pell Company's fabric is made from recycled bottles.
identify what the company makes|The Pell Company makes backpacks.
@ The Hollis Orchestra performed a new symphony in 2023. // The symphony was written by composer Min-ji Cho. // It was inspired by the sounds of a rain forest. // Musicians used rain sticks and wooden frogs as instruments. // The performance sold out in one day.
identify the composer of the symphony|The symphony the Hollis Orchestra performed was written by composer Min-ji Cho.
explain what inspired the symphony|Min-ji Cho's symphony was inspired by the sounds of a rain forest.
describe an unusual feature of the performance|Musicians played rain sticks and wooden frogs during the performance.
emphasize the performance's popularity|The Hollis Orchestra's performance of the new symphony sold out in one day.
specify when the orchestra performed the symphony|The Hollis Orchestra performed Cho's symphony in 2023.
@ Honeybees live in hives with thousands of other bees. // Carpenter bees usually live alone. // Honeybees make honey. // Carpenter bees do not make honey. // Both kinds of bees pollinate flowers.
emphasize a difference in how the bees live|Honeybees live in hives with thousands of other bees, while carpenter bees usually live alone.|3
emphasize a similarity between the two kinds of bees|Both honeybees and carpenter bees pollinate flowers.
emphasize a difference in what the bees produce|Unlike honeybees, carpenter bees do not make honey.|4
describe how honeybees live|Honeybees live in hives with thousands of other bees.
identify something honeybees produce|Honeybees make honey.
@ In 1921, engineer Clara Dunn designed a new kind of water pump. // Her pump had no moving parts. // It used air pressure to push water uphill. // Farmers in dry regions used the pump to water crops. // Dunn received a patent for the pump in 1923.
explain how Dunn's pump worked|Dunn's pump used air pressure to push water uphill.
emphasize what made Dunn's pump unusual|Dunn's pump was unusual because it had no moving parts.
describe how farmers used the pump|Farmers in dry regions used Dunn's pump to water crops.
specify when Dunn received a patent|Clara Dunn received a patent for her pump in 1923.
specify when Dunn designed her pump|Clara Dunn designed her water pump in 1921.
@ Linguist Farah Haidari studies whistled languages. // In a whistled language, speakers whistle words instead of saying them. // Whistled speech can travel up to 5 kilometers. // Haidari recorded whistlers in a mountain village in Turkey. // She found that listeners understood about 90 percent of whistled words.
explain what a whistled language is|In a whistled language, speakers whistle words instead of saying them.
emphasize an advantage of whistled speech|Whistled speech can travel up to 5 kilometers, much farther than ordinary speech can.
describe Haidari's research method|Haidari recorded whistlers in a mountain village in Turkey.
present Haidari's finding|Haidari found that listeners understood about 90 percent of whistled words.
identify Haidari's field of study|Farah Haidari is a linguist who studies whistled languages.
identify the country where Haidari did her recordings|Haidari's recordings were made in Turkey.
@ The Carver Museum received a donation of 300 quilts in 2022. // The quilts were made by women in Alabama between 1900 and 1950. // Many quilts use fabric from old clothing. // The museum plans to display 40 of the quilts next year. // Curator Lydia Moss calls the collection "a record of family history."
emphasize the size of the donation|In 2022, the Carver Museum received a donation of 300 quilts.
identify who made the quilts and when|The quilts were made by women in Alabama between 1900 and 1950.
describe the materials used in many of the quilts|Many of the donated quilts use fabric from old clothing.
present the museum's plans for the collection|The Carver Museum plans to display 40 of the quilts next year.
present the curator's view of the collection|Curator Lydia Moss calls the quilt collection "a record of family history."
@ Tidal energy uses the movement of ocean tides to make electricity. // Tides are very predictable. // Wind and solar power depend on the weather. // Tidal power plants are expensive to build. // Few tidal power plants exist today.
explain what tidal energy is|Tidal energy uses the movement of ocean tides to make electricity.
emphasize an advantage of tidal energy over wind and solar power|Unlike wind and solar power, which depend on the weather, tidal energy relies on very predictable tides.|4
present a drawback of tidal energy|Tidal power plants are expensive to build.
emphasize how uncommon tidal power plants are|Few tidal power plants exist today.
explain what wind and solar power depend on|Wind and solar power depend on the weather.
@ Anthropologist Ruth Kimani studied how children in Kenya play games. // She watched children in three villages for one year. // She recorded more than 100 different games. // Many games involved counting or rhythm. // Kimani argues that the games help children learn math skills.
present the topic of Kimani's study|Ruth Kimani studied how children in Kenya play games.
describe how long Kimani's observations lasted|Kimani observed children in three villages for one year.
emphasize the variety of games Kimani found|Kimani recorded more than 100 different games.
present Kimani's argument about the games|Kimani argues that children's games help them learn math skills.
describe a common feature of the games|Many of the games Kimani recorded involved counting or rhythm.
@ The Vela Telescope was launched into space in 2018. // It observes light that human eyes cannot see. // In 2021, it discovered a planet orbiting a distant star. // The planet is about twice the size of Earth. // It takes 14 days to orbit its star.
specify when the telescope was launched|The Vela Telescope was launched into space in 2018.
explain what kind of light the telescope observes|The Vela Telescope observes light that human eyes cannot see.
present the telescope's 2021 discovery|In 2021, the Vela Telescope discovered a planet orbiting a distant star.
compare the planet's size to Earth's|The planet the Vela Telescope discovered is about twice the size of Earth.
emphasize how quickly the planet orbits its star|The planet takes just 14 days to orbit its star.
@ Two cities, Port Elm and Granby, built new parks in 2020. // Port Elm's park is 50 acres. // Granby's park is 12 acres. // Port Elm's park has a lake. // Granby's park has a skate park.
emphasize a difference in the parks' sizes|Port Elm's new park is 50 acres, while Granby's is only 12 acres.|4
emphasize a similarity between the two cities|Both Port Elm and Granby built new parks in 2020.
emphasize a difference in the parks' features|Port Elm's park has a lake, whereas Granby's park has a skate park.|3
identify a feature of Granby's park|Granby's park has a skate park.
specify the size of Port Elm's park|Port Elm's new park is 50 acres.
@ Chef Aiko Mori wanted to reduce food waste in her restaurant. // She began using vegetable scraps to make soup stock. // She turned stale bread into croutons. // Her restaurant's food waste dropped by 40 percent in one year. // Mori now teaches workshops for other chefs.
present Mori's goal|Chef Aiko Mori wanted to reduce food waste in her restaurant.
describe a method Mori used to reduce waste|Mori began using vegetable scraps to make soup stock.
present the result of Mori's efforts|Mori's restaurant cut its food waste by 40 percent in one year.
explain how Mori shares what she learned|Aiko Mori now teaches workshops for other chefs.
describe what Mori does with stale bread|Mori turns stale bread into croutons.
@ Axolotls are salamanders native to lakes near Mexico City. // They can regrow lost legs, tails, and even parts of their hearts. // Scientist Peter Lang studies how axolotls regrow body parts. // Lang hopes his research will help doctors treat injuries in humans. // Wild axolotls are critically endangered.
explain what makes axolotls unusual|Axolotls can regrow lost legs, tails, and even parts of their hearts.
present the aim of Lang's research|Peter Lang studies how axolotls regrow body parts.
explain why Lang's research could matter to people|Lang hopes his research on axolotls will help doctors treat human injuries.
identify where axolotls are native|Axolotls are native to lakes near Mexico City.
emphasize the conservation status of wild axolotls|Wild axolotls are critically endangered.
@ Author Benjamin Hale wrote a novel called The Lantern Keeper. // It was published in 2017. // The novel is set in a lighthouse in Maine. // Its main character is a girl who keeps a secret diary. // Hale based the story on his grandmother's childhood.
identify the setting of the novel|The Lantern Keeper is set in a lighthouse in Maine.
explain what inspired the novel|Benjamin Hale based The Lantern Keeper on his grandmother's childhood.
describe the novel's main character|The main character of The Lantern Keeper is a girl who keeps a secret diary.
specify when the novel was published|Benjamin Hale's novel The Lantern Keeper was published in 2017.
introduce the novel to an audience unfamiliar with it|Benjamin Hale's 2017 novel The Lantern Keeper tells the story of a girl living in a Maine lighthouse.|0,3
@ The city of Westport started a bike-sharing program in 2019. // Riders can rent bikes from 60 stations. // In the first year, riders took 200,000 trips. // In 2022, riders took 450,000 trips. // The city plans to add 20 stations.
emphasize the program's growth|Bike-share trips in Westport rose from 200,000 in the first year to 450,000 in 2022.|4
present the city's plans for the program|Westport plans to add 20 bike-share stations.
specify the number of stations|Riders in Westport can rent bikes from 60 stations.
identify when the program began|Westport started its bike-sharing program in 2019.
specify the number of trips in 2022|In 2022, riders took 450,000 bike-share trips in Westport.
@ Marine biologist Sofia Lind studied coral reefs near Australia. // She measured the reefs' growth for five years. // Reefs in cooler water grew 3 centimeters per year. // Reefs in warmer water grew 1 centimeter per year. // Lind suggests that warming oceans may slow reef growth.
present the topic of Lind's research|Sofia Lind studied coral reefs near Australia.
describe the length of Lind's study|Lind measured coral reef growth for five years.
contrast the growth rates of reefs in cool and warm water|Reefs in cooler water grew 3 centimeters per year, but reefs in warmer water grew only 1 centimeter per year.|4
present Lind's suggestion based on her data|Lind suggests that warming oceans may slow the growth of coral reefs.
specify how fast reefs in cooler water grew|Lind found that reefs in cooler water grew 3 centimeters per year.
@ Painter Jorge Alvarez is known for his portraits of farmworkers. // He grew up on a farm in California. // He paints with bright, bold colors. // His painting Harvest Morning was bought by a national museum in 2020. // Alvarez says he wants to honor people whose work often goes unnoticed.
explain the subject of Alvarez's art|Jorge Alvarez is known for his portraits of farmworkers.
describe Alvarez's painting style|Alvarez paints with bright, bold colors.
emphasize a recognition Alvarez's work received|In 2020, a national museum bought Alvarez's painting Harvest Morning.
explain Alvarez's purpose in painting farmworkers|Alvarez wants his portraits to honor people whose work often goes unnoticed.
describe Alvarez's background|Jorge Alvarez grew up on a farm in California.
@ Arctic foxes and red foxes both live in northern Canada. // Arctic foxes have white fur in winter. // Red foxes have reddish-orange fur all year. // Arctic foxes have short ears that help keep in heat. // Red foxes are larger than arctic foxes.
emphasize a difference in the foxes' fur|Arctic foxes have white fur in winter, while red foxes have reddish-orange fur all year.|4
emphasize a difference in the foxes' sizes|Red foxes are larger than arctic foxes.
emphasize a similarity between the two foxes|Both arctic foxes and red foxes live in northern Canada.
explain how arctic foxes' ears help them|Arctic foxes' short ears help them keep in heat.
describe the arctic fox's winter fur|In winter, arctic foxes have white fur.
@ Psychologist Dana Whitfield studied how music affects focus. // She asked 80 students to solve puzzles. // Half listened to calm music, and half worked in silence. // Students who heard calm music solved 15 percent more puzzles. // Whitfield plans to test other types of music next.
present the aim of Whitfield's study|Dana Whitfield studied how music affects people's ability to focus.
describe the setup of the study|Whitfield had half of 80 students solve puzzles while listening to calm music and half work in silence.|4
present the study's result|Students who heard calm music solved 15 percent more puzzles than those who worked in silence.
present Whitfield's next step|Whitfield plans to test other types of music next.
specify the number of participants|Whitfield's study included 80 students.|
@ The Ridgeway Tunnel opened in 1994. // It runs under a mountain for 7 miles. // Before the tunnel, drivers took a 40-mile mountain road. // The tunnel cut travel time between two towns from 90 minutes to 15 minutes. // About 12,000 vehicles use it daily.
emphasize how much the tunnel reduced travel time|The Ridgeway Tunnel cut travel time between the two towns from 90 minutes to just 15 minutes.
specify the tunnel's length|The Ridgeway Tunnel runs under a mountain for 7 miles.
describe the route drivers used before the tunnel|Before the Ridgeway Tunnel opened, drivers took a 40-mile mountain road.
emphasize how many vehicles use the tunnel|About 12,000 vehicles use the Ridgeway Tunnel each day.
specify when the tunnel opened|The Ridgeway Tunnel opened in 1994.
@ Weaver Amina Diallo makes baskets from recycled plastic bags. // She learned basket weaving from her mother in Senegal. // Each basket uses about 200 bags. // Her baskets have been sold in 14 countries. // Diallo hires local women to help weave.
explain what Diallo's baskets are made from|Amina Diallo makes baskets from recycled plastic bags.
describe how Diallo learned her craft|Diallo learned basket weaving from her mother in Senegal.
emphasize how many bags each basket uses|Each of Diallo's baskets uses about 200 plastic bags.|0
emphasize how widely Diallo's baskets have been sold|Diallo's baskets have been sold in 14 countries.
explain how Diallo supports her community|Diallo hires local women to help weave her baskets.
@ Saturn has more than 140 known moons. // Its largest moon, Titan, is bigger than the planet Mercury. // Titan has lakes of liquid methane. // Saturn's rings are made mostly of ice. // Saturn is the sixth planet from the Sun.
emphasize how many moons Saturn has|Saturn has more than 140 known moons.
emphasize the size of Titan|Titan, Saturn's largest moon, is bigger than the planet Mercury.
describe an unusual feature of Titan|Titan has lakes of liquid methane.
explain what Saturn's rings are made of|Saturn's rings are made mostly of ice.
identify Saturn's position in the solar system|Saturn is the sixth planet from the Sun.
@ In 2021, the town of Birchfield switched its streetlights to LED bulbs. // The old bulbs used 900,000 kilowatt-hours of electricity per year. // The LED bulbs use 350,000 kilowatt-hours per year. // The switch cost $400,000. // The town expects to save $60,000 per year on electricity.
emphasize how much less electricity the new bulbs use|Birchfield's LED streetlights use 350,000 kilowatt-hours per year, compared with 900,000 for the old bulbs.|4
present the cost of the switch|Switching Birchfield's streetlights to LED bulbs cost $400,000.
present the expected savings|Birchfield expects to save $60,000 per year on electricity.
specify when the switch happened|Birchfield switched its streetlights to LED bulbs in 2021.
specify how much electricity the old bulbs used|Birchfield's old streetlight bulbs used 900,000 kilowatt-hours per year.
@ Historian Luis Ortega studied a 1700s ship that sank off Florida. // Divers found 3,000 objects in the wreck. // The objects included coins, dishes, and a compass. // Ortega used the coins to date the wreck to 1733. // The objects are now displayed in a museum in Miami.
present the topic of Ortega's research|Luis Ortega studied a 1700s ship that sank off the coast of Florida.
emphasize the number of objects found|Divers found 3,000 objects in the shipwreck.
describe the kinds of objects found|Objects found in the wreck included coins, dishes, and a compass.
explain how Ortega dated the wreck|Ortega used coins found in the wreck to date it to 1733.
identify where the objects are now|The objects from the wreck are now displayed in a museum in Miami.
@ Bamboo and oak are both used to make floors. // Bamboo can be harvested after 5 years of growth. // Oak trees take about 50 years to be ready. // Bamboo floors cost less than oak floors. // Oak floors usually last longer.
emphasize a difference in how fast the plants can be harvested|Bamboo can be harvested after 5 years, while oak trees take about 50 years to be ready.|4
emphasize an advantage of oak floors|Oak floors usually last longer than bamboo floors.
emphasize an advantage of bamboo floors in cost|Bamboo floors cost less than oak floors.
emphasize a similarity between bamboo and oak|Both bamboo and oak are used to make floors.
specify how long oak trees take to be ready|Oak trees take about 50 years to be ready for harvest.
@ Dr. Hana Sato developed a new test for a common plant disease. // The old test took two weeks to give results. // Sato's test gives results in 30 minutes. // Farmers can use the test in their fields. // It costs about $5 per test.
emphasize how much faster Sato's test is than the old test|Sato's test gives results in 30 minutes, while the old test took two weeks.|3
present the cost of Sato's test|Sato's plant disease test costs about $5 per test.
explain where farmers can use the test|Farmers can use Sato's test right in their fields.
specify how long Sato's test takes|Sato's plant disease test gives results in 30 minutes.
identify what Sato developed|Dr. Hana Sato developed a new test for a common plant disease.
@ The Mirador Hotel in Lisbon was built in 1890. // It was originally a private home. // It became a hotel in 1962. // It has 48 rooms. // Its rooftop offers views of the Tagus River.
describe the building's original purpose|The Mirador Hotel was originally built as a private home.
specify when the building became a hotel|The Mirador Hotel became a hotel in 1962.
describe the hotel's views|The Mirador Hotel's rooftop offers views of the Tagus River.
emphasize the hotel's size|The Mirador Hotel has 48 rooms.
specify when the building was constructed|The Mirador Hotel was built in 1890.
@ Elephants communicate using low sounds called rumbles. // Humans cannot hear most rumbles. // Rumbles can travel up to 10 kilometers. // Researcher Kofi Mensah recorded rumbles in Ghana. // He found that elephants use different rumbles to greet and to warn.
explain what rumbles are|Elephants communicate using low sounds called rumbles.
emphasize how far rumbles travel|Elephant rumbles can travel up to 10 kilometers.
present Mensah's finding|Mensah found that elephants use different rumbles to greet and to warn one another.
explain why people rarely notice rumbles|Humans cannot hear most elephant rumbles.
describe Mensah's research|Kofi Mensah recorded elephant rumbles in Ghana.
@ Rivera High School started a student-run bakery in 2020. // Students bake bread and muffins every morning. // The bakery sells to teachers and families. // Profits pay for class field trips. // In 2023, the bakery earned $8,000.
explain how the bakery's profits are used|The student bakery's profits pay for class field trips.
emphasize how much money the bakery has earned|In 2023, Rivera High School's student bakery earned $8,000.
describe what students bake|Students at the bakery bake bread and muffins every morning.
identify the bakery's customers|The student bakery sells to teachers and families.
specify when the bakery started|Rivera High School started its student-run bakery in 2020.
@ Ecologist Mei Chen studied squirrels in city parks and in forests. // City squirrels approached people within 2 meters. // Forest squirrels ran away when people were 10 meters away. // Chen believes city squirrels have become used to humans. // She plans to study squirrels in suburbs next.
contrast the behavior of city and forest squirrels|City squirrels approached people within 2 meters, whereas forest squirrels fled when people were 10 meters away.|3,4
present Chen's explanation for the difference|Chen believes city squirrels have become used to humans.
present Chen's plans for future research|Chen plans to study squirrels in suburbs next.
describe the behavior of forest squirrels|Forest squirrels ran away when people were 10 meters away.
identify the two groups Chen studied|Chen studied squirrels living in city parks and in forests.
@ The Thornton Library's bookmobile began service in 1956. // It carries about 3,000 books. // It visits 25 rural towns each month. // In 2019, a new bookmobile with solar panels replaced the old one. // The new bookmobile also offers free Wi-Fi.
emphasize how many towns the bookmobile serves|The Thornton Library's bookmobile visits 25 rural towns each month.
describe features of the new bookmobile|The new bookmobile has solar panels and offers free Wi-Fi.|5
specify how many books the bookmobile carries|The bookmobile carries about 3,000 books.
specify when the bookmobile service began|The Thornton Library's bookmobile began service in 1956.
identify when the new bookmobile arrived|A new bookmobile replaced the old one in 2019.
emphasize a service the new bookmobile offers|The new bookmobile offers free Wi-Fi.
@ Composer Nadia Petrov writes music for video games. // She studied piano in Moscow. // Her music for the game Skyward Isles won an award in 2022. // She uses real orchestras instead of computer sounds. // Petrov says game music should make players feel part of a story.
identify the kind of music Petrov writes|Nadia Petrov writes music for video games.
emphasize an award Petrov's work received|Petrov's music for Skyward Isles won an award in 2022.
describe Petrov's approach to recording music|Petrov uses real orchestras instead of computer sounds.
present Petrov's view of game music|Petrov says game music should make players feel part of a story.
describe Petrov's training|Nadia Petrov studied piano in Moscow.
@ Geologist Ravi Patel studies sand dunes in Namibia. // Some dunes there are more than 300 meters tall. // The dunes are red because the sand contains iron. // Patel measures how fast the dunes move. // He found that some dunes shift about 5 meters per year.
explain why the dunes are red|The Namibian dunes are red because their sand contains iron.
emphasize the height of some dunes|Some of the dunes in Namibia are more than 300 meters tall.
present Patel's finding|Patel found that some dunes shift about 5 meters per year.
describe what Patel measures|Ravi Patel measures how fast the dunes in Namibia move.
identify where Patel conducts research|Geologist Ravi Patel studies sand dunes in Namibia.
@ The Greenway Trail opened in 2017 on an old railroad line. // It is 22 miles long. // It connects four towns. // About 250,000 people use the trail each year. // Local businesses near the trail report higher sales.
explain what the trail was built on|The Greenway Trail was built on an old railroad line.
emphasize the trail's popularity|About 250,000 people use the Greenway Trail each year.
present an economic benefit of the trail|Businesses near the Greenway Trail report higher sales.
specify the trail's length|The Greenway Trail is 22 miles long.
explain how many towns the trail connects|The Greenway Trail connects four towns.
@ Writer Chloe Dubois wrote a cookbook about French village food. // She visited 60 villages to collect recipes. // The book includes 150 recipes. // Many recipes were passed down orally and never written before. // The book won a cooking award in 2021.
describe how Dubois gathered recipes|Dubois visited 60 villages to collect recipes for her cookbook.
emphasize why many recipes in the book are rare|Many recipes in Dubois's cookbook had been passed down orally and never written before.
specify how many recipes the book includes|Dubois's cookbook includes 150 recipes.
present an honor the book received|Dubois's cookbook won a cooking award in 2021.
identify the topic of Dubois's cookbook|Chloe Dubois wrote a cookbook about French village food.
@ Kangaroos and koalas are both native to Australia. // Kangaroos eat grass. // Koalas eat eucalyptus leaves. // Kangaroos can hop at speeds of 60 kilometers per hour. // Koalas sleep up to 20 hours a day.
emphasize a difference in the animals' diets|Kangaroos eat grass, while koalas eat eucalyptus leaves.|4,5
emphasize a similarity between the two animals|Both kangaroos and koalas are native to Australia.
emphasize the kangaroo's speed|Kangaroos can hop at speeds of 60 kilometers per hour.
emphasize how much koalas sleep|Koalas sleep up to 20 hours a day.
identify what kangaroos eat|Kangaroos eat mostly grass.
identify what koalas eat|Koalas eat eucalyptus leaves.
@ Biologist Irene Vasquez studied tomato plants grown with music. // One group of plants heard classical music for three hours a day. // Another group grew in silence. // After two months, both groups were the same height. // Vasquez concluded that the music had no effect on growth.
present the aim of Vasquez's study|Irene Vasquez studied whether tomato plants grow differently when exposed to music.
describe the setup of the experiment|One group of plants heard classical music daily, while another grew in silence.
present the result of the experiment|After two months, both groups of plants were the same height.
present Vasquez's conclusion|Vasquez concluded that music had no effect on tomato plant growth.
specify how long the plants heard music each day|The plants in the music group heard classical music for three hours a day.
@ The Arden Company makes electric buses. // Each bus can travel 250 miles on one charge. // Charging takes about four hours. // The city of Fairview bought 30 Arden buses in 2022. // Fairview plans to replace all its diesel buses by 2030.
emphasize how far an Arden bus can travel|An Arden electric bus can travel 250 miles on one charge.
specify how long charging takes|Charging an Arden bus takes about four hours.
present Fairview's purchase|In 2022, the city of Fairview bought 30 Arden buses.
present Fairview's long-term goal|Fairview plans to replace all its diesel buses by 2030.
identify what the Arden Company makes|The Arden Company makes electric buses.
@ Poet Malik Johnson writes about growing up in Detroit. // His first collection, Steel Rivers, was published in 2016. // His poems often mention cars and factories. // He teaches poetry at a community college. // In 2022, he was named Michigan's poet laureate.
explain the subject of Johnson's poetry|Malik Johnson writes poems about growing up in Detroit.
identify Johnson's first collection|Johnson's first poetry collection, Steel Rivers, was published in 2016.
describe images that often appear in Johnson's poems|Johnson's poems often mention cars and factories.
emphasize an honor Johnson received|In 2022, Malik Johnson was named Michigan's poet laureate.
describe Johnson's work as a teacher|Malik Johnson teaches poetry at a community college.
@ Researchers at Lakeview University studied sleep in teenagers. // They tracked 500 students for one school year. // Students who slept at least 8 hours had higher grades. // Students who used phones before bed slept less. // The researchers recommend turning off phones an hour before bedtime.
present the topic of the study|Researchers at Lakeview University studied sleep in teenagers.
describe the scope of the study|The researchers tracked 500 students for one school year.
present a finding about sleep and grades|Students who slept at least 8 hours had higher grades.
present a finding about phone use|Students who used phones before bed slept less.
present the researchers' recommendation|The researchers recommend turning off phones an hour before bedtime.
@ The Tavira Aqueduct was built in Portugal in the 1500s. // It carried water 18 kilometers to the city. // It has 160 stone arches. // It was used until 1950. // Today, people can walk along the top of it.
explain the aqueduct's original purpose|The Tavira Aqueduct carried water 18 kilometers to the city.
describe a feature of the aqueduct's design|The Tavira Aqueduct has 160 stone arches.
specify how long the aqueduct was used|The Tavira Aqueduct was used until 1950.
describe how people use the aqueduct today|Today, people can walk along the top of the Tavira Aqueduct.
specify when the aqueduct was built|The Tavira Aqueduct was built in the 1500s.
@ Leatherback turtles are the largest turtles in the world. // They can weigh up to 700 kilograms. // They eat mainly jellyfish. // They can dive deeper than 1,000 meters. // Leatherbacks migrate thousands of kilometers each year.
emphasize the leatherback's weight|Leatherback turtles can weigh up to 700 kilograms.
identify what leatherbacks mainly eat|Leatherback turtles eat mainly jellyfish.
emphasize how deep leatherbacks can dive|Leatherbacks can dive deeper than 1,000 meters.
emphasize how far leatherbacks travel|Leatherbacks migrate thousands of kilometers each year.
compare leatherbacks' size to that of other turtles|Leatherbacks are the largest turtles in the world.
@ Architect Yuki Ono designs homes made of shipping containers. // Each container is 40 feet long. // Ono's homes cost about half as much as traditional homes. // They can be built in six weeks. // Ono has designed more than 100 container homes.
identify what Ono's homes are made from|Yuki Ono designs homes made of shipping containers.
emphasize the cost advantage of Ono's homes|Ono's container homes cost about half as much as traditional homes.
emphasize how quickly Ono's homes can be built|Ono's container homes can be built in six weeks.
emphasize how many homes Ono has designed|Yuki Ono has designed more than 100 container homes.
specify the size of each container|Each shipping container Ono uses is 40 feet long.
@ The Sandia Food Bank gave out 2 million meals in 2022. // It relies on 900 volunteers. // It serves families in four counties. // Demand rose by 25 percent from 2021 to 2022. // The food bank plans to open a second warehouse.
emphasize how many meals the food bank provided|The Sandia Food Bank gave out 2 million meals in 2022.
emphasize the food bank's reliance on volunteers|The Sandia Food Bank relies on 900 volunteers.
emphasize the increase in demand|Demand at the Sandia Food Bank rose by 25 percent from 2021 to 2022.
present the food bank's plans|The Sandia Food Bank plans to open a second warehouse.
identify the area the food bank serves|The Sandia Food Bank serves families in four counties.
@ Mathematician Ada Lin studies patterns in nature. // She found that pinecone scales grow in spirals. // The numbers of spirals often match numbers in the Fibonacci sequence. // In the Fibonacci sequence, each number is the sum of the two before it. // Lin wrote a book about math in nature for children.
explain what the Fibonacci sequence is|In the Fibonacci sequence, each number is the sum of the two numbers before it.
present Lin's finding about pinecones|Lin found that the scales of pinecones grow in spirals.
explain how pinecone spirals relate to the Fibonacci sequence|The numbers of spirals on pinecones often match numbers in the Fibonacci sequence.
describe Lin's book|Ada Lin wrote a book about math in nature for children.
identify Lin's area of study|Mathematician Ada Lin studies patterns in nature.
@ The Orion Ballet performed a new dance called Tidewater in 2023. // The dance was created by choreographer Lena Moreau. // It tells the story of a fishing town. // Dancers perform on a stage covered with real sand. // Critics praised the dance's music and costumes.
identify who created the dance|Tidewater was created by choreographer Lena Moreau.
describe the story the dance tells|Tidewater tells the story of a fishing town.
describe an unusual feature of the stage|Dancers perform Tidewater on a stage covered with real sand.
present critics' response to the dance|Critics praised Tidewater's music and costumes.
specify when the ballet performed the dance|The Orion Ballet performed Tidewater in 2023.
@ Meteorologist Sam Fischer studies hailstorms. // Hailstones form when raindrops freeze in high, cold clouds. // The largest hailstone recorded in the U.S. was 8 inches wide. // Fischer uses radar to predict where hail will fall. // His warnings give farmers about 30 minutes to protect crops.
explain how hailstones form|Hailstones form when raindrops freeze in high, cold clouds.
emphasize the size of the largest U.S. hailstone|The largest hailstone recorded in the U.S. was 8 inches wide.
describe the tool Fischer uses|Sam Fischer uses radar to predict where hail will fall.
explain how Fischer's work helps farmers|Fischer's hail warnings give farmers about 30 minutes to protect crops.
identify Fischer's area of study|Meteorologist Sam Fischer studies hailstorms.
@ Two rivers, the Alder and the Crane, flow through Carson County. // The Alder is 80 miles long. // The Crane is 35 miles long. // Both rivers are popular for fishing. // The Alder flows into a lake, while the Crane flows into the ocean.
emphasize a difference in the rivers' lengths|The Alder River is 80 miles long, while the Crane River is only 35 miles long.|4
emphasize a similarity between the two rivers|Both the Alder and the Crane Rivers are popular for fishing.
emphasize a difference in where the rivers end|The Alder River flows into a lake, whereas the Crane River flows into the ocean.
identify the county the rivers flow through|The Alder and Crane Rivers flow through Carson County.
specify the length of the Alder River|The Alder River is 80 miles long.
@ Inventor Maya Torres designed a shoe that charges a phone. // The shoe turns the energy of walking into electricity. // Ten kilometers of walking can charge a phone about halfway. // Torres tested the shoe with hikers in Peru. // She hopes to sell the shoe in 2026.
explain how Torres's shoe works|Torres's shoe turns the energy of walking into electricity.
emphasize how much walking is needed to charge a phone|Ten kilometers of walking in Torres's shoe can charge a phone about halfway.
describe how Torres tested the shoe|Torres tested the shoe with hikers in Peru.
present Torres's plans for the shoe|Maya Torres hopes to sell her shoe in 2026.
identify what Torres designed|Maya Torres designed a shoe that can charge a phone.
@ Sociologist Karen Wu studied how people use public libraries. // She surveyed 1,200 library visitors. // 45 percent came to use computers. // 30 percent came to borrow books. // Wu argues that libraries should expand their technology services.
present the topic of Wu's study|Karen Wu studied how people use public libraries.
describe the size of Wu's survey|Wu surveyed 1,200 library visitors.
present the most common reason people visited|Wu found that 45 percent of visitors came to use computers.
present Wu's recommendation|Wu argues that libraries should expand their technology services.
specify the share of visitors who came to borrow books|Wu found that 30 percent of visitors came to borrow books.
@ The Ferris Cave in Kentucky was discovered in 1931. // It has more than 20 miles of passages. // Blind fish live in its underground streams. // Tours of the cave began in 1950. // The cave stays at 54 degrees Fahrenheit all year.
specify when the cave was discovered|The Ferris Cave was discovered in 1931.
emphasize the size of the cave|The Ferris Cave has more than 20 miles of passages.
describe an unusual animal in the cave|Blind fish live in the Ferris Cave's underground streams.
describe the cave's temperature|The Ferris Cave stays at 54 degrees Fahrenheit all year.
specify when tours of the cave began|Tours of the Ferris Cave began in 1950.
@ Nurse Grace Adeyemi started a mobile health clinic in 2018. // The clinic travels in a van to rural villages. // It offers free checkups and vaccines. // It has served more than 20,000 patients. // Adeyemi trains local volunteers to help.
explain how the clinic reaches patients|Adeyemi's clinic travels in a van to rural villages.
describe the services the clinic offers|The mobile clinic offers free checkups and vaccines.
emphasize how many patients the clinic has served|Adeyemi's mobile clinic has served more than 20,000 patients.
explain how Adeyemi involves the community|Adeyemi trains local volunteers to help at the clinic.
specify when the clinic began|Grace Adeyemi started her mobile health clinic in 2018.
@ Owls and hawks are both birds of prey. // Owls hunt mostly at night. // Hawks hunt during the day. // Owls can turn their heads about 270 degrees. // Hawks can spot prey from more than a mile away.
emphasize a difference in when the birds hunt|Owls hunt mostly at night, while hawks hunt during the day.|4
emphasize a similarity between owls and hawks|Owls and hawks are both birds of prey.
describe a special ability of owls|Owls can turn their heads about 270 degrees.
describe a special ability of hawks|Hawks can spot prey from more than a mile away.
explain when hawks hunt|Hawks hunt during the day.
@ Author Teodora Ilić writes mystery novels set in Belgrade. // Her detective is a retired music teacher. // Her novels have sold 2 million copies. // They have been translated into 18 languages. // A television series based on her books began in 2023.
describe Ilić's detective|Ilić's detective is a retired music teacher.
emphasize the commercial success of Ilić's novels|Teodora Ilić's novels have sold 2 million copies.
emphasize the international reach of Ilić's novels|Ilić's novels have been translated into 18 languages.
present a recent adaptation of Ilić's work|A television series based on Ilić's novels began in 2023.
identify the setting of Ilić's novels|Teodora Ilić writes mystery novels set in Belgrade.
@ The city of Norwood replaced a parking lot with a wetland in 2018. // The wetland absorbs rainwater during storms. // Flooding on nearby streets dropped by 70 percent. // More than 60 bird species have been seen at the wetland. // The project cost $2 million.
explain how the wetland helps during storms|Norwood's wetland absorbs rainwater during storms.
emphasize the wetland's effect on flooding|Flooding on streets near Norwood's wetland dropped by 70 percent.
emphasize the wetland's value for wildlife|More than 60 bird species have been seen at Norwood's wetland.
present the cost of the project|Norwood's wetland project cost $2 million.
explain what the wetland replaced|Norwood's wetland replaced a parking lot.
@ Chemist Omar Farouk developed a plastic made from seaweed. // The plastic breaks down in six weeks in soil. // Ordinary plastic can take hundreds of years to break down. // Farouk's plastic can be used for food packaging. // A grocery chain began testing it in 2023.
identify what Farouk's plastic is made from|Omar Farouk developed a plastic made from seaweed.
emphasize how quickly Farouk's plastic breaks down compared with ordinary plastic|Farouk's plastic breaks down in six weeks, while ordinary plastic can take hundreds of years.|4
describe a use for Farouk's plastic|Farouk's seaweed plastic can be used for food packaging.
present a recent test of the plastic|A grocery chain began testing Farouk's plastic in 2023.
explain how long ordinary plastic takes to break down|Ordinary plastic can take hundreds of years to break down.
@ The Kell Family Farm has grown strawberries since 1948. // It covers 120 acres. // Visitors can pick their own berries in June. // The farm sells jam made from its berries. // Fourth-generation farmer Alice Kell now runs the farm.
specify how long the farm has grown strawberries|The Kell Family Farm has grown strawberries since 1948.
identify who runs the farm today|Fourth-generation farmer Alice Kell now runs the Kell Family Farm.
describe an activity for visitors|Visitors to the Kell Family Farm can pick their own berries in June.
describe a product the farm sells|The Kell Family Farm sells jam made from its berries.
emphasize the size of the farm|The Kell Family Farm covers 120 acres.
@ Archaeologist Helen Brandt excavated a village in Scotland. // The village is about 5,000 years old. // Its stone houses were buried by sand for centuries. // The houses contain stone beds and shelves. // Brandt believes about 50 people lived in the village.
emphasize the age of the village|The village Brandt excavated is about 5,000 years old.
explain why the village was well preserved|The village's stone houses were buried by sand for centuries.
describe the furniture found in the houses|The houses contain stone beds and shelves.
present Brandt's estimate of the population|Brandt believes about 50 people lived in the village.
identify the country where Brandt worked|Archaeologist Helen Brandt excavated a village in Scotland.
@ Solar panels on the roof of Lincoln Middle School were installed in 2020. // They produce about 70 percent of the school's electricity. // The school saves about $30,000 per year. // Students use data from the panels in science class. // The district plans to add panels to five more schools.
emphasize how much of the school's electricity the panels produce|The solar panels produce about 70 percent of Lincoln Middle School's electricity.
present the financial benefit of the panels|The solar panels save Lincoln Middle School about $30,000 per year.
explain how students use the panels|Students use data from the solar panels in science class.
present the district's future plans|The district plans to add solar panels to five more schools.
specify when the panels were installed|The solar panels at Lincoln Middle School were installed in 2020.
@ Violins and cellos are both string instruments. // A violin is about 60 centimeters long. // A cello is about 120 centimeters long. // Violinists hold the instrument under the chin. // Cellists sit and hold the instrument between their knees.
emphasize a difference in the instruments' sizes|A violin is about 60 centimeters long, while a cello is about twice that length.
emphasize a difference in how the instruments are held|Violinists hold the instrument under the chin, whereas cellists hold it between their knees.|3,4
emphasize a similarity between the instruments|Violins and cellos are both string instruments.
explain how violinists hold their instrument|Violinists hold their instrument under the chin.
explain how cellists hold their instrument|Cellists sit and hold their instrument between their knees.
@ Economist Jamal Reed studied the effects of a four-day workweek. // A company in Ohio tried the schedule for six months. // Employees worked 32 hours instead of 40. // Productivity stayed the same. // Employee sick days fell by 30 percent.
present the topic of Reed's study|Jamal Reed studied the effects of a four-day workweek.
describe the schedule change|Employees at the company worked 32 hours a week instead of 40.
present the finding about productivity|Productivity stayed the same under the four-day schedule.
present the finding about sick days|Employee sick days fell by 30 percent under the four-day schedule.
identify the length of the trial|The Ohio company tried the four-day schedule for six months.
@ The Juniper Bridge in Oregon was built in 1932. // It is a steel arch bridge. // It crosses a canyon 300 feet deep. // It was closed for repairs from 2019 to 2021. // About 9,000 vehicles cross it each day.
emphasize the depth of the canyon the bridge crosses|The Juniper Bridge crosses a canyon 300 feet deep.
describe the bridge's design|The Juniper Bridge is a steel arch bridge.
explain when the bridge was closed|The Juniper Bridge was closed for repairs from 2019 to 2021.
emphasize how heavily the bridge is used|About 9,000 vehicles cross the Juniper Bridge each day.
specify when the bridge was built|The Juniper Bridge was built in 1932.
@ Zoologist Keisha Grant studied crows in Seattle. // She wore a mask while trapping and tagging some crows. // Later, crows scolded anyone wearing that mask. // Crows that had never been trapped also scolded the mask. // Grant concluded that crows teach each other to recognize threats.
describe Grant's method|Grant wore a mask while trapping and tagging some crows.
present how the trapped crows reacted later|Later, the crows scolded anyone wearing the mask.
present the surprising finding about crows that were never trapped|Even crows that had never been trapped scolded the mask.
present Grant's conclusion|Grant concluded that crows teach each other to recognize threats.
identify where Grant conducted her study|Keisha Grant studied crows in Seattle.
@ Painter Sun-hee Park creates art using coffee instead of paint. // She uses different strengths of coffee for light and dark shades. // Her portraits take about 20 hours each. // Her work was shown at a gallery in Seoul in 2022. // Park says coffee gives her paintings a warm, natural tone.
explain what materials Park uses|Sun-hee Park creates art using coffee instead of paint.
describe how Park creates different shades|Park uses different strengths of coffee for light and dark shades.
emphasize how long Park's portraits take|Each of Park's coffee portraits takes about 20 hours.
identify where Park's work was shown|Park's work was shown at a gallery in Seoul in 2022.
present Park's explanation of her choice of material|Park says coffee gives her paintings a warm, natural tone.
@ The Alvarado Dam was removed in 2019. // The dam had blocked salmon from swimming upstream for 80 years. // In 2022, scientists counted 4,000 salmon above the old dam site. // Before removal, almost no salmon were found there. // Local tribes led the effort to remove the dam.
explain why the dam was removed|The Alvarado Dam had blocked salmon from swimming upstream for 80 years.
emphasize the effect of the dam's removal on salmon|After the dam was removed, salmon above the site went from almost none to 4,000.|4
identify who led the removal effort|Local tribes led the effort to remove the Alvarado Dam.
specify when the dam was removed|The Alvarado Dam was removed in 2019.
present the salmon count from 2022|In 2022, scientists counted 4,000 salmon above the old dam site.
@ Designer Felix Aldana creates furniture from fallen trees. // He collects trees that fell during storms. // Each table he makes shows the tree's natural rings. // His furniture is sold in 12 stores. // Aldana plants a new tree for every piece he sells.
explain where Aldana gets his wood|Felix Aldana collects trees that fell during storms.
describe a feature of Aldana's tables|Each of Aldana's tables shows the tree's natural rings.
emphasize how widely Aldana's furniture is sold|Aldana's furniture is sold in 12 stores.
explain how Aldana gives back to the environment|Aldana plants a new tree for every piece he sells.
identify what Aldana makes|Felix Aldana creates furniture from fallen trees.
@ Rain forests cover about 6 percent of Earth's land. // They contain more than half of all plant and animal species. // The Amazon is the largest rain forest. // Rain forests produce a large share of Earth's oxygen. // Many medicines come from rain forest plants.
emphasize how much of Earth's land rain forests cover|Rain forests cover about 6 percent of Earth's land.
emphasize rain forests' importance for biodiversity|Rain forests contain more than half of all plant and animal species.
identify the largest rain forest|The Amazon is the largest rain forest on Earth.
explain a benefit of rain forests to medicine|Many medicines come from rain forest plants.
explain rain forests' role in producing oxygen|Rain forests produce a large share of Earth's oxygen.
@ Teacher Maria Lopez started a chess club at her school in 2015. // The club began with 6 students. // It now has 70 members. // In 2023, the team won a state championship. // Lopez says chess teaches patience and planning.
emphasize the club's growth|Lopez's chess club has grown from 6 students to 70 members.|4
present a major achievement of the club|In 2023, the chess team won a state championship.
present Lopez's view of chess|Lopez says chess teaches patience and planning.
specify when the club started|Maria Lopez started the chess club in 2015.
specify the club's current size|The chess club now has 70 members.
@ Mount Kora is a volcano in Indonesia. // It last erupted in 2010. // Its peak is 2,900 meters high. // About 100,000 people live near the volcano. // Scientists monitor it with 20 sensors.
specify when Mount Kora last erupted|Mount Kora last erupted in 2010.
emphasize the height of Mount Kora|Mount Kora's peak is 2,900 meters high.
emphasize how many people live near the volcano|About 100,000 people live near Mount Kora.
describe how scientists monitor the volcano|Scientists monitor Mount Kora with 20 sensors.
identify where Mount Kora is located|Mount Kora is a volcano in Indonesia.
@ Neuroscientist Elif Demir studied how people learn new languages. // She scanned the brains of adults learning Spanish. // After six months, a brain area linked to memory had grown larger. // Learners who practiced daily showed the most growth. // Demir believes language learning strengthens the brain.
present the aim of Demir's study|Elif Demir studied how people learn new languages.
describe Demir's method|Demir scanned the brains of adults learning Spanish.
present Demir's main finding|After six months, a brain area linked to memory had grown larger in the learners.
present the finding about daily practice|Learners who practiced daily showed the most brain growth.
present Demir's broader conclusion|Demir believes that learning a language strengthens the brain.
@ The Calloway Prize is given each year to a young scientist. // It was created in 1998. // Winners receive $50,000. // The 2023 winner was biologist Nora Finch. // Finch studies how plants respond to drought.
explain what the Calloway Prize honors|The Calloway Prize is given each year to a young scientist.
specify the prize amount|Winners of the Calloway Prize receive $50,000.
identify the 2023 winner|Biologist Nora Finch won the Calloway Prize in 2023.
describe Finch's research|Nora Finch studies how plants respond to drought.
specify when the prize was created|The Calloway Prize was created in 1998.
@ The Stillwater Market opened in 1870. // It is one of the oldest public markets in the country. // It has 85 vendor stalls. // Most vendors sell food grown within 50 miles. // The market is open every day except Monday.
emphasize the market's history|Opened in 1870, the Stillwater Market is one of the oldest public markets in the country.|4
specify how many vendor stalls the market has|The Stillwater Market has 85 vendor stalls.
describe where most vendors' food comes from|Most vendors at the Stillwater Market sell food grown within 50 miles.
specify when the market is open|The Stillwater Market is open every day except Monday.
specify when the market opened|The Stillwater Market opened in 1870.
@ Giraffes and zebras share the African savanna. // Giraffes eat leaves from tall trees. // Zebras eat grass. // Zebras often stay near giraffes. // Giraffes can spot predators from far away, warning zebras of danger.
emphasize a difference in what the animals eat|Giraffes eat leaves from tall trees, while zebras eat grass.|3,5
explain why zebras often stay near giraffes|Because giraffes can spot predators from far away, zebras benefit from staying near them.|4
emphasize a similarity between the animals|Giraffes and zebras share the African savanna.
identify what zebras eat|Zebras eat grass.
describe a special ability of giraffes|Giraffes can spot predators from far away.
identify what giraffes eat|Giraffes eat leaves from tall trees.
@ Engineer Tariq Aziz designed a water filter for villages without clean water. // The filter uses sand and charcoal. // It removes 99 percent of bacteria. // Each filter costs about $20. // More than 5,000 filters are now in use in Pakistan.
explain what materials the filter uses|Aziz's water filter uses sand and charcoal.
emphasize how effective the filter is|Aziz's water filter removes 99 percent of bacteria.
emphasize the filter's low cost|Each of Aziz's water filters costs about $20.
emphasize how widely the filter is used|More than 5,000 of Aziz's filters are now in use in Pakistan.
present the purpose of Aziz's design|Tariq Aziz designed a water filter for villages without clean water.
@ Writer Ines Duarte published a travel book in 2021. // The book describes her trip along the Silk Road. // She traveled 7,000 kilometers by train and bus. // The trip took five months. // The book includes her own photographs.
describe the route of Duarte's trip|Ines Duarte's travel book describes her trip along the Silk Road.
emphasize the distance Duarte traveled|Duarte traveled 7,000 kilometers by train and bus.
emphasize how long the trip took|Duarte's trip along the Silk Road took five months.
describe a feature of the book|Duarte's travel book includes her own photographs.
specify when the book was published|Ines Duarte published her travel book in 2021.
@ Physicist Rana Aziz studies how soap bubbles pop. // She filmed bubbles with a camera that records 100,000 frames per second. // Bubbles pop in less than one millisecond. // A hole forms and spreads across the bubble. // Aziz says the research could help improve foam materials.
describe the tool Aziz used|Rana Aziz filmed bubbles with a camera that records 100,000 frames per second.
emphasize how quickly bubbles pop|Soap bubbles pop in less than one millisecond.
explain how a bubble pops|When a bubble pops, a hole forms and spreads across it.
explain a possible application of the research|Aziz says her research could help improve foam materials.
identify Aziz's research topic|Physicist Rana Aziz studies how soap bubbles pop.
@ The town of Perrin held its first film festival in 2016. // The festival shows films made by local students. // In 2016, it showed 12 films. // In 2023, it showed 60 films. // The winning film receives a $1,000 scholarship.
emphasize the festival's growth|The Perrin film festival grew from 12 films in 2016 to 60 films in 2023.|4
explain what kind of films the festival shows|The Perrin film festival shows films made by local students.
describe the festival's award|The winning film at the Perrin festival receives a $1,000 scholarship.
specify when the festival began|Perrin held its first film festival in 2016.
specify how many films were shown in 2023|In 2023, the Perrin film festival showed 60 films.
@ Moss grows on trees, rocks, and buildings. // It has no roots. // It absorbs water through its leaves. // Moss can survive being dried out for years. // Some cities use moss walls to clean the air.
explain how moss absorbs water|Moss absorbs water through its leaves.
emphasize moss's ability to survive drought|Moss can survive being dried out for years.
present a use for moss in cities|Some cities use moss walls to clean the air.
describe where moss grows|Moss grows on trees, rocks, and buildings.
identify a part that moss lacks|Moss has no roots.
@ The Kestrel Company makes drones for mapping forests. // Its drones fly for up to 90 minutes. // They use lasers to measure tree heights. // Forest managers in 10 countries use the drones. // The company was founded in 2015 by Eva Lindgren.
explain what the company's drones are used for|The Kestrel Company makes drones for mapping forests.
emphasize how long the drones can fly|Kestrel drones can fly for up to 90 minutes.
explain how the drones measure trees|Kestrel drones use lasers to measure tree heights.
emphasize how widely the drones are used|Forest managers in 10 countries use Kestrel drones.
identify the company's founder|The Kestrel Company was founded in 2015 by Eva Lindgren.
@ Nutritionist Laila Haddad studied school breakfast programs. // She compared 40 schools that served free breakfast with 40 that did not. // Students at schools with free breakfast missed fewer days of school. // Their test scores were about 5 percent higher. // Haddad recommends that all schools offer free breakfast.
describe how Haddad designed her study|Haddad compared 40 schools that served free breakfast with 40 schools that did not.
present the finding about attendance|Students at schools with free breakfast missed fewer days of school.
present the finding about test scores|Students at schools with free breakfast had test scores about 5 percent higher.
present Haddad's recommendation|Haddad recommends that all schools offer free breakfast.
identify the topic of Haddad's research|Laila Haddad studied school breakfast programs.
@ The Sycamore Lighthouse was built in 1858. // It is 110 feet tall. // Its light can be seen 20 miles out at sea. // It became automated in 1985, so no keeper lives there. // It is now a museum.
emphasize how far the light can be seen|The Sycamore Lighthouse's light can be seen 20 miles out at sea.
emphasize the lighthouse's height|The Sycamore Lighthouse is 110 feet tall.
explain why no keeper lives at the lighthouse|Because the Sycamore Lighthouse was automated in 1985, no keeper lives there.
describe how the lighthouse is used today|The Sycamore Lighthouse is now a museum.
specify when the lighthouse was built|The Sycamore Lighthouse was built in 1858.
@ Dancer Kwame Asante blends hip-hop with traditional Ghanaian dance. // He grew up in Accra and moved to London at 16. // He founded a dance company in 2014. // The company has performed in 25 countries. // Asante teaches free classes for young people.
describe Asante's dance style|Kwame Asante blends hip-hop with traditional Ghanaian dance.
describe Asante's background|Asante grew up in Accra and moved to London at 16.
emphasize how widely Asante's company has performed|Asante's dance company has performed in 25 countries.
explain how Asante serves young people|Asante teaches free dance classes for young people.
specify when Asante founded his company|Kwame Asante founded his dance company in 2014.
@ Lake Vostok lies beneath the ice of Antarctica. // It is covered by about 4 kilometers of ice. // It has been cut off from the surface for millions of years. // Scientists drilled down to the lake in 2012. // They hope to find microbes that live there.
explain where Lake Vostok is located|Lake Vostok lies beneath the ice of Antarctica.
emphasize how thick the ice above the lake is|Lake Vostok is covered by about 4 kilometers of ice.
emphasize how long the lake has been isolated|Lake Vostok has been cut off from the surface for millions of years.
present what scientists hope to find|Scientists hope to find microbes living in Lake Vostok.
specify when scientists reached the lake|Scientists drilled down to Lake Vostok in 2012.
@ The Bellmont Youth Orchestra has 90 members. // Its musicians are ages 12 to 18. // It performs four concerts a year. // In 2022, it toured Italy. // Many former members now play in professional orchestras.
emphasize the size of the orchestra|The Bellmont Youth Orchestra has 90 members.
describe the ages of the orchestra's musicians|The Bellmont Youth Orchestra's musicians are ages 12 to 18.
present a notable trip the orchestra took|In 2022, the Bellmont Youth Orchestra toured Italy.
emphasize the success of former members|Many former members of the Bellmont Youth Orchestra now play in professional orchestras.
specify how often the orchestra performs|The Bellmont Youth Orchestra performs four concerts a year.
@ Historian Carmen Ruiz studied women who worked as telephone operators in the 1920s. // Operators connected calls by plugging in cords by hand. // A busy operator handled up to 300 calls an hour. // Many operators went on strike in 1923 for higher pay. // Ruiz published her research in 2020.
present the topic of Ruiz's research|Carmen Ruiz studied women who worked as telephone operators in the 1920s.
explain how operators connected calls|Telephone operators connected calls by plugging in cords by hand.
emphasize how demanding the operators' work was|A busy telephone operator handled up to 300 calls an hour.
describe an action the operators took in 1923|In 1923, many operators went on strike for higher pay.
specify when Ruiz published her research|Carmen Ruiz published her research in 2020.
@ The Hartwell Wind Farm began operating in 2020. // It has 45 wind turbines. // Each turbine is 150 meters tall. // The farm powers about 60,000 homes. // Sheep graze on the land between the turbines.
emphasize how many homes the wind farm powers|The Hartwell Wind Farm powers about 60,000 homes.
specify how many turbines the farm has|The Hartwell Wind Farm has 45 wind turbines.
emphasize the height of the turbines|Each turbine at the Hartwell Wind Farm is 150 meters tall.
describe another use of the land|Sheep graze on the land between the Hartwell turbines.
specify when the farm began operating|The Hartwell Wind Farm began operating in 2020.
@ Biologist Aaron Wells studied how hermit crabs choose shells. // He placed shells of different sizes near 200 crabs. // Most crabs chose shells slightly larger than their bodies. // Crabs often waited in line to trade shells with one another. // Wells said the crabs' behavior is more social than scientists expected.
describe Wells's method|Wells placed shells of different sizes near 200 hermit crabs.
present the finding about shell size|Most hermit crabs chose shells slightly larger than their bodies.
describe how crabs trade shells|Hermit crabs often waited in line to trade shells with one another.
present Wells's conclusion|Wells said hermit crabs' behavior is more social than scientists expected.
identify the topic of Wells's study|Aaron Wells studied how hermit crabs choose their shells.
@ The Oyelaran Gallery in Lagos opened in 2019. // It shows work by young African artists. // It has hosted 40 exhibitions. // Half of the artists shown were under 30. // Founder Bisi Oyelaran wants to give new artists a place to be seen.
specify when the gallery opened|The Oyelaran Gallery in Lagos opened in 2019.
explain whose work the gallery shows|The Oyelaran Gallery shows work by young African artists.
emphasize how many exhibitions the gallery has hosted|The Oyelaran Gallery has hosted 40 exhibitions.
present the founder's goal|Bisi Oyelaran wants to give new artists a place to be seen.
emphasize how young many of the artists are|Half of the artists shown at the Oyelaran Gallery were under 30.
@ The city of Eastvale added bus-only lanes on Main Street in 2021. // Before the change, buses took 25 minutes to cross downtown. // After the change, they took 14 minutes. // Bus ridership rose by 18 percent. // The city plans to add bus lanes on two more streets.
emphasize the effect of the bus lanes on travel time|After Eastvale added bus-only lanes, buses crossed downtown in 14 minutes instead of 25.|4
present the effect on ridership|Bus ridership in Eastvale rose by 18 percent after the bus lanes were added.
present the city's future plans|Eastvale plans to add bus lanes on two more streets.
specify when the bus lanes were added|Eastvale added bus-only lanes on Main Street in 2021.
specify how long buses took before the change|Before the bus lanes, buses took 25 minutes to cross downtown Eastvale.
@ Snow leopards live in the mountains of Central Asia. // Their thick tails help them balance on steep rocks. // They can leap up to 15 meters. // Fewer than 7,000 remain in the wild. // They are rarely seen, so they are called "ghosts of the mountains."
explain how snow leopards' tails help them|Snow leopards' thick tails help them balance on steep rocks.
emphasize how far snow leopards can leap|Snow leopards can leap up to 15 meters.
emphasize how few snow leopards remain|Fewer than 7,000 snow leopards remain in the wild.
explain the origin of the snow leopard's nickname|Because they are rarely seen, snow leopards are called "ghosts of the mountains."
identify where snow leopards live|Snow leopards live in the mountains of Central Asia.
@ Author Rhea Kapoor wrote a graphic novel about her grandmother's journey from India to Canada. // The book took four years to complete. // Kapoor drew every page by hand. // It was published in 2022. // Teachers in several provinces now use it in history classes.
identify the subject of Kapoor's graphic novel|Rhea Kapoor's graphic novel tells of her grandmother's journey from India to Canada.
emphasize how long the book took to finish|Kapoor's graphic novel took four years to complete.
describe how Kapoor created the artwork|Kapoor drew every page of her graphic novel by hand.
explain how the book is being used in schools|Teachers in several provinces use Kapoor's graphic novel in history classes.
specify when the book was published|Rhea Kapoor's graphic novel was published in 2022.
@ Astronomer Lucia Ferro studies comets. // Comets are balls of ice and dust that orbit the Sun. // When a comet nears the Sun, its ice turns to gas and forms a glowing tail. // Ferro tracked a comet called Halden-3 for two years. // She found that its tail was 4 million kilometers long.
explain what comets are|Comets are balls of ice and dust that orbit the Sun.
explain how a comet's tail forms|When a comet nears the Sun, its ice turns to gas and forms a glowing tail.
describe how long Ferro tracked Halden-3|Ferro tracked the comet Halden-3 for two years.
present Ferro's finding about Halden-3|Ferro found that Halden-3's tail was 4 million kilometers long.
identify Ferro's field of research|Astronomer Lucia Ferro studies comets.
`,2);
const RH=sets(`
@ Many scientists believed that bumblebees could not learn by watching other bees. // Researcher Ilse Brandt trained some bumblebees to pull a string to reach a sugar reward. // Untrained bees then watched the trained bees. // The observing bees learned to pull the string much faster than bees that had not watched. // Brandt's study was published in 2022.
present Brandt's study and its findings to an audience unfamiliar with bumblebee learning|In a 2022 study, Ilse Brandt found that bumblebees that watched trained bees pull a string for sugar learned the task faster themselves.|2,3,4
emphasize how Brandt's findings challenged an earlier belief|Although many scientists believed bumblebees could not learn by watching, Brandt's study showed that they can.|5
describe Brandt's method|Brandt trained some bumblebees to pull a string to reach a sugar reward and had untrained bees watch them.
present the key result of the study|Bees that watched trained bees learned to pull the string much faster than bees that had not watched.
specify when Brandt's study was published|Ilse Brandt's study of bumblebees was published in 2022.
present the belief Brandt's study addressed|Many scientists believed that bumblebees could not learn by watching other bees.
@ The Rosetta Stone, found in 1799, contains the same text in three scripts. // One of the scripts is ancient Greek, which scholars could read. // Another is Egyptian hieroglyphs, which no one could read at the time. // Jean-François Champollion used the stone to decipher hieroglyphs in 1822. // The stone is now in the British Museum.
explain why the Rosetta Stone was useful for deciphering hieroglyphs|Because the Rosetta Stone repeats the same text in Greek, which scholars could read, it offered a key to the hieroglyphs.
identify who deciphered hieroglyphs and when|Jean-François Champollion deciphered Egyptian hieroglyphs in 1822.
introduce the Rosetta Stone to an audience unfamiliar with it|Found in 1799, the Rosetta Stone is a slab that contains the same text in three different scripts.
identify where the stone is kept today|The Rosetta Stone is now kept in the British Museum.
emphasize the state of knowledge about hieroglyphs before 1822|At the time the Rosetta Stone was found, no one could read Egyptian hieroglyphs.
@ Urban heat islands are city areas that are hotter than nearby rural areas. // Dark pavement and roofs absorb heat. // Researcher Omar Siddiqui measured temperatures in Phoenix. // Neighborhoods with few trees were up to 7 degrees hotter than neighborhoods with many trees. // Siddiqui argues that planting trees is a low-cost way to cool cities.
explain what an urban heat island is|Urban heat islands are city areas that are hotter than nearby rural areas.
present Siddiqui's finding to support a recommendation|Because neighborhoods with few trees were up to 7 degrees hotter, Siddiqui argues that planting trees is a low-cost way to cool cities.|4,5
explain a cause of urban heat islands|Dark pavement and roofs absorb heat, helping to create urban heat islands.
describe where Siddiqui conducted his research|Omar Siddiqui measured temperatures in neighborhoods in Phoenix.
present Siddiqui's data without his recommendation|In Phoenix, neighborhoods with few trees were up to 7 degrees hotter than those with many trees.
present Siddiqui's recommendation|Siddiqui argues that planting trees is a low-cost way to cool cities.
@ The novel Middlemarch was written by George Eliot and published in 1871–1872. // George Eliot was the pen name of Mary Ann Evans. // Evans used a male pen name partly so her work would be taken seriously. // Middlemarch follows the lives of residents of a fictional English town. // Many critics consider it one of the greatest English novels.
introduce Middlemarch to an audience unfamiliar with the novel|Middlemarch, a novel published in 1871–1872, follows the lives of residents of a fictional English town.|4
explain why Mary Ann Evans used a pen name|Mary Ann Evans wrote under a male pen name partly so that her work would be taken seriously.
emphasize the novel's reputation|Many critics consider Middlemarch one of the greatest English novels.
identify the real name of the author George Eliot|George Eliot was the pen name of Mary Ann Evans.
specify when Middlemarch was published|Middlemarch was published in 1871–1872.
@ Sea stars in the Pacific began dying from a wasting disease in 2013. // Sea stars eat sea urchins. // Without sea stars, urchin populations grew quickly. // Urchins eat kelp, and large kelp forests disappeared. // Ecologist Ana Ruiz says the case shows how losing one species can change an entire ecosystem.
make a generalization about ecosystems based on the sea star example|The decline of sea stars shows how losing one species can change an entire ecosystem.
explain the chain of events that led to kelp loss|After sea stars died off, urchin populations grew and ate so much kelp that large kelp forests disappeared.|4
specify when the sea stars began dying|Sea stars in the Pacific began dying from a wasting disease in 2013.
explain what sea stars eat|Sea stars feed on sea urchins.
describe the effect of the sea star die-off on urchins|Without sea stars, sea urchin populations grew quickly.
@ Both the 1918 Spanish flu and COVID-19 spread around the world. // The Spanish flu was caused by an influenza virus. // COVID-19 is caused by a coronavirus. // Vaccines for COVID-19 were available within a year. // No vaccine for the Spanish flu was ever developed during that pandemic.
emphasize a similarity between the two pandemics|Both the 1918 Spanish flu and COVID-19 spread around the world.
emphasize a difference in the viruses that caused the pandemics|The Spanish flu was caused by an influenza virus, whereas COVID-19 is caused by a coronavirus.|4
emphasize a difference in the availability of vaccines|Vaccines for COVID-19 arrived within a year, but no vaccine for the Spanish flu was developed during that pandemic.|3
specify how quickly COVID-19 vaccines became available|Vaccines for COVID-19 were available within a year.
identify the cause of COVID-19|COVID-19 is caused by a coronavirus.
@ Engineer Sibusiso Dlamini studied bridges made from bamboo. // Bamboo is lighter than steel. // Bamboo can be as strong as steel under tension. // Bamboo grows back within a few years after cutting. // Dlamini built a test bridge in South Africa that held 20 tons.
emphasize bamboo's environmental advantage|Because bamboo grows back within a few years after cutting, it is a renewable building material.
emphasize bamboo's strength as a building material|Under tension, bamboo can be as strong as steel.
present the result of Dlamini's test|Dlamini's test bridge in South Africa held 20 tons.
compare bamboo's weight to steel's|Bamboo is lighter than steel.
identify the topic of Dlamini's research|Sibusiso Dlamini studied bridges made from bamboo.
@ Octavia Butler was an American science fiction writer. // Her novel Kindred was published in 1979. // In Kindred, a modern Black woman travels back in time to a plantation in the 1800s. // Butler was the first science fiction writer to receive a MacArthur Fellowship. // She received the fellowship in 1995.
introduce Octavia Butler to an audience unfamiliar with her|Octavia Butler was an American science fiction writer whose novels include Kindred.
describe the plot of Kindred|In Kindred, a modern Black woman travels back in time to a plantation in the 1800s.
emphasize a historic honor Butler received|Butler was the first science fiction writer to receive a MacArthur Fellowship.
specify when Kindred was published|Octavia Butler's novel Kindred was published in 1979.
specify when Butler received the fellowship|Octavia Butler received a MacArthur Fellowship in 1995.
@ Researchers wanted to know whether dogs can tell human emotions apart. // They showed 50 dogs photos of happy and angry human faces. // Dogs looked longer at angry faces. // Their heart rates also rose when they saw angry faces. // The researchers concluded that dogs respond differently to human emotions.
present the research question|Researchers wanted to know whether dogs can tell human emotions apart.
describe the researchers' method|Researchers showed 50 dogs photos of happy and angry human faces.
present the evidence supporting the researchers' conclusion|When shown angry faces, dogs looked longer and their heart rates rose.|5
present the researchers' conclusion|The researchers concluded that dogs respond differently to human emotions.
specify the number of dogs in the study|The study included 50 dogs.
present the finding about how long dogs looked at faces|Dogs looked longer at angry faces than at happy ones.
@ The Great Wall of China was built over many centuries. // Most of the wall that stands today was built during the Ming dynasty (1368–1644). // The wall stretches more than 20,000 kilometers, including all its branches. // It was built to protect against invasions from the north. // Today, it is one of the most visited sites in the world.
explain the purpose of the Great Wall|The Great Wall of China was built to protect against invasions from the north.
identify when most of the current wall was built|Most of the Great Wall that stands today was built during the Ming dynasty.
emphasize the length of the wall|Including all its branches, the Great Wall stretches more than 20,000 kilometers.
emphasize the wall's popularity today|Today, the Great Wall is one of the most visited sites in the world.
emphasize that the wall was not built all at once|The Great Wall of China was built over many centuries.
@ For decades, historians assumed that medieval peasants rarely traveled. // Historian Mirela Costa studied 600 court records from 14th-century England. // The records list where witnesses were born and where they lived. // About 40 percent of witnesses lived more than 20 miles from their birthplace. // Costa argues that medieval peasants moved more often than historians had assumed.
emphasize how Costa's conclusion differs from earlier assumptions|Costa argues that, contrary to what historians long assumed, medieval peasants moved fairly often.|4
describe the sources Costa used|Mirela Costa studied 600 court records from 14th-century England.
explain what information the records contain|The court records list where witnesses were born and where they lived.
present the data that support Costa's argument|About 40 percent of witnesses in the records lived more than 20 miles from their birthplace.
present the earlier assumption about peasant travel|For decades, historians assumed that medieval peasants rarely traveled.
@ Lithium-ion batteries power most phones and electric cars. // Lithium is mined in only a few countries. // Sodium-ion batteries use sodium, which can be taken from seawater. // Sodium-ion batteries store less energy than lithium-ion batteries of the same size. // Chemist Yara Nassar is working to improve sodium-ion batteries.
emphasize an advantage of sodium-ion batteries over lithium-ion batteries|Unlike lithium, which is mined in only a few countries, the sodium in sodium-ion batteries can be taken from seawater.|4
emphasize a disadvantage of sodium-ion batteries|Sodium-ion batteries store less energy than lithium-ion batteries of the same size.
explain what lithium-ion batteries are used for|Lithium-ion batteries power most phones and electric cars.
describe Nassar's work|Chemist Yara Nassar is working to improve sodium-ion batteries.
explain where the sodium for the batteries can come from|The sodium in sodium-ion batteries can be taken from seawater.
@ The Harlem Renaissance was a flowering of Black art and literature in the 1920s. // It was centered in the Harlem neighborhood of New York City. // Zora Neale Hurston was one of its writers. // Hurston also studied folklore as an anthropologist. // Her novel Their Eyes Were Watching God was published in 1937.
introduce the Harlem Renaissance to an audience unfamiliar with it|The Harlem Renaissance was a flowering of Black art and literature centered in Harlem in the 1920s.|4
describe Hurston's work outside of writing fiction|In addition to writing fiction, Zora Neale Hurston studied folklore as an anthropologist.
identify Hurston's connection to the Harlem Renaissance|Zora Neale Hurston was one of the writers of the Harlem Renaissance.
specify when Their Eyes Were Watching God was published|Hurston's novel Their Eyes Were Watching God was published in 1937.
specify where the Harlem Renaissance was centered|The Harlem Renaissance was centered in the Harlem neighborhood of New York City.
@ Researchers tested two ways of studying for exams. // One group reread their notes several times. // Another group quizzed themselves on the material. // A week later, the self-quizzing group scored 20 percent higher on a test. // The researchers recommend practice testing as a study method.
emphasize the difference in outcomes between the two groups|A week later, students who quizzed themselves scored 20 percent higher than students who reread their notes.|4
present the researchers' recommendation|The researchers recommend practice testing as a study method.
describe the two study methods that were compared|One group of students reread their notes, while the other quizzed themselves.|4
identify the purpose of the research|Researchers tested two ways of studying for exams.
describe the study method of the first group|One group of students reread their notes several times.
@ The mimic octopus can imitate other sea animals. // It can flatten itself to look like a poisonous flatfish. // It can spread its arms to look like a lionfish. // Scientists believe the imitations scare away predators. // The mimic octopus was first described by scientists in 1998.
make a generalization about the mimic octopus's abilities|The mimic octopus can imitate a variety of other sea animals.
give an example of an animal the octopus imitates|The mimic octopus can flatten itself to look like a poisonous flatfish.
explain why scientists think the octopus imitates other animals|Scientists believe the mimic octopus's imitations scare away predators.
specify when the octopus was first described|The mimic octopus was first described by scientists in 1998.
give a second example of an animal the octopus imitates|The mimic octopus can spread its arms to look like a lionfish.
@ Economist Hugo Mendes studied minimum wage increases in 12 cities. // Some people predicted that higher wages would cause restaurants to cut jobs. // Mendes found that restaurant employment stayed about the same. // Worker turnover dropped by 15 percent. // Mendes says lower turnover may have saved businesses money on training.
emphasize how Mendes's findings contradict a prediction|Although some predicted job cuts, Mendes found that restaurant employment stayed about the same.|4,5
present a possible benefit of higher wages for businesses|Mendes says lower worker turnover may have saved businesses money on training.
present the finding about worker turnover|Worker turnover dropped by 15 percent after the wage increases.
describe the scope of Mendes's study|Hugo Mendes studied minimum wage increases in 12 cities.
present the prediction Mendes tested|Some people predicted that higher wages would cause restaurants to cut jobs.
present the finding about employment|Mendes found that restaurant employment stayed about the same.
@ The Svalbard Global Seed Vault is in Norway, near the North Pole. // It stores seeds from nearly every country. // It holds more than 1 million seed samples. // The vault is built deep inside a mountain to keep seeds frozen. // Its purpose is to protect crops from loss due to war or disaster.
explain the purpose of the seed vault|The Svalbard Global Seed Vault protects crops from being lost due to war or disaster.
introduce the seed vault to an audience unfamiliar with it|Located in Norway, the Svalbard Global Seed Vault stores more than 1 million seed samples from nearly every country.|3,4,5
explain how the vault keeps seeds frozen|The seed vault is built deep inside a mountain to keep its seeds frozen.
emphasize the size of the vault's collection|The Svalbard vault holds more than 1 million seed samples.
emphasize the international scope of the collection|The Svalbard vault stores seeds from nearly every country.
identify the country where the vault is located|The Svalbard Global Seed Vault is in Norway.
@ Two painters, Hiro Sato and Elena Ruiz, both painted the same harbor. // Sato painted the harbor at dawn in soft blues. // Ruiz painted it at noon in bright yellows and reds. // Sato's painting shows empty boats. // Ruiz's painting shows crowds of workers.
emphasize a similarity between the two paintings|Hiro Sato and Elena Ruiz both painted the same harbor.
emphasize a difference in the paintings' colors and times of day|Sato painted the harbor at dawn in soft blues, while Ruiz painted it at noon in bright yellows and reds.|4
emphasize a difference in what the paintings show|Sato's painting shows empty boats, whereas Ruiz's shows crowds of workers.|3
describe what Ruiz's painting shows|Elena Ruiz's painting of the harbor shows crowds of workers.
describe the colors Sato used|Hiro Sato painted the harbor in soft blues.
@ Before the 1960s, most scientists thought the continents did not move. // Geologist Marie Tharp mapped the floor of the Atlantic Ocean in the 1950s. // Her maps revealed a long ridge running down the middle of the ocean. // The ridge supported the idea that the seafloor was spreading. // Tharp's work helped convince scientists that continents move.
emphasize the significance of Tharp's work|Tharp's maps helped convince scientists that the continents move.
describe what Tharp's maps revealed|Tharp's maps revealed a long ridge running down the middle of the Atlantic Ocean.
present the view Tharp's work helped overturn|Before the 1960s, most scientists thought the continents did not move.
explain how the ridge related to seafloor spreading|The ridge Tharp mapped supported the idea that the seafloor was spreading.
specify when Tharp mapped the Atlantic floor|Marie Tharp mapped the floor of the Atlantic Ocean in the 1950s.
@ Some cities have tried "congestion pricing," charging drivers to enter busy areas. // London began charging drivers in 2003. // Traffic in central London fell by about 30 percent in the first year. // Stockholm began a similar program in 2007. // Money from the charges is often used to improve public transit.
make a generalization about congestion pricing|Some cities charge drivers a fee to enter busy areas, a policy called congestion pricing.
present evidence of congestion pricing's effectiveness|After London began charging drivers in 2003, traffic in central London fell by about 30 percent in the first year.|4
explain how the money from the charges is used|Money from congestion charges is often used to improve public transit.
specify when Stockholm began its program|Stockholm began a congestion pricing program in 2007.
specify when London began its program|London began charging drivers to enter its center in 2003.
@ Ancient Polynesian navigators sailed across thousands of kilometers of open ocean. // They did not use compasses or maps. // They read the stars, ocean swells, and the flight of birds to find land. // In 1976, a crew sailed a traditional canoe from Hawaii to Tahiti using these methods. // The voyage showed that such long trips were possible without modern tools.
emphasize the significance of the 1976 voyage|The 1976 voyage showed that long ocean trips were possible without modern navigation tools.
explain how Polynesian navigators found land|Polynesian navigators read the stars, ocean swells, and the flight of birds to find land.
describe the 1976 voyage|In 1976, a crew sailed a traditional canoe from Hawaii to Tahiti using traditional methods.
emphasize the distances Polynesian navigators traveled|Ancient Polynesian navigators sailed across thousands of kilometers of open ocean.
identify tools the navigators did not use|Ancient Polynesian navigators did not use compasses or maps.
@ Psychologist Nadia Osei studied whether handwriting notes helps memory. // Students either typed or handwrote notes during a lecture. // Typists recorded more words. // Handwriters remembered more key ideas a week later. // Osei suggests that handwriting forces students to summarize, which aids learning.
present an unexpected finding of the study|Although typists recorded more words, students who handwrote notes remembered more key ideas.|3,4
present Osei's explanation for her results|Osei suggests that handwriting forces students to summarize, which helps them learn.
describe the design of the study|Students in Osei's study either typed or handwrote notes during a lecture.
present the finding about how many words typists recorded|Students who typed notes recorded more words than those who handwrote.
present the finding about what handwriters remembered|A week later, students who handwrote notes remembered more key ideas.
@ The Voyager 1 spacecraft was launched in 1977. // It was designed to study Jupiter and Saturn. // In 2012, it became the first human-made object to enter interstellar space. // It is now more than 24 billion kilometers from Earth. // It still sends data, though its signal takes over 22 hours to reach Earth.
emphasize Voyager 1's historic achievement|In 2012, Voyager 1 became the first human-made object to enter interstellar space.
emphasize how far Voyager 1 has traveled|Voyager 1 is now more than 24 billion kilometers from Earth.
explain Voyager 1's original mission|Voyager 1 was designed to study Jupiter and Saturn.
emphasize how long Voyager 1's signals take to arrive|Voyager 1's signal takes over 22 hours to reach Earth.
specify when Voyager 1 was launched|The Voyager 1 spacecraft was launched in 1977.
@ Beavers build dams that flood streams and create ponds. // Many ranchers once saw beavers as pests. // Studies show beaver ponds store water during droughts. // Beaver ponds also slow the spread of wildfires. // Some ranchers in Nevada now welcome beavers onto their land.
explain how ranchers' views of beavers have changed|Although many ranchers once saw beavers as pests, some in Nevada now welcome them onto their land.|4
present a benefit of beaver ponds during droughts|Beaver ponds store water during droughts.
present a benefit of beaver ponds during wildfires|Beaver ponds can slow the spread of wildfires.
explain how beavers create ponds|Beavers build dams that flood streams and create ponds.
describe how some Nevada ranchers treat beavers today|Some ranchers in Nevada now welcome beavers onto their land.
@ Poet Emily Dickinson wrote nearly 1,800 poems. // Fewer than a dozen were published during her lifetime. // Her sister found the poems after Dickinson died in 1886. // The first collection was published in 1890. // Dickinson is now considered one of America's greatest poets.
emphasize how little of Dickinson's work was published in her lifetime|Although Emily Dickinson wrote nearly 1,800 poems, fewer than a dozen were published during her lifetime.|4
explain how Dickinson's poems came to light|Dickinson's sister found her poems after she died in 1886.
emphasize Dickinson's reputation today|Emily Dickinson is now considered one of America's greatest poets.
specify when the first collection of Dickinson's poems was published|The first collection of Dickinson's poems was published in 1890.
specify how many poems Dickinson wrote|Emily Dickinson wrote nearly 1,800 poems.
@ Many people think cities have little wildlife. // Biologist Tom Akana set up 100 motion cameras across Chicago. // The cameras recorded coyotes, foxes, deer, and raccoons. // Coyotes were found in nearly every part of the city. // Akana says cities can support more wildlife than people expect.
challenge a common belief about cities|Contrary to the common belief that cities have little wildlife, Akana's cameras recorded coyotes, foxes, deer, and raccoons across Chicago.|4
describe Akana's method|Tom Akana set up 100 motion cameras across Chicago.
present the finding about coyotes|Coyotes were found in nearly every part of Chicago.
present Akana's broader conclusion|Akana says cities can support more wildlife than people expect.
identify the animals the cameras recorded|Akana's cameras recorded coyotes, foxes, deer, and raccoons.
@ The Hubble Space Telescope was launched in 1990. // Its first images were blurry because of a flaw in its main mirror. // In 1993, astronauts installed corrective optics. // After the repair, Hubble produced sharp images. // Hubble has since made more than 1.5 million observations.
explain why Hubble's first images were blurry|Hubble's first images were blurry because of a flaw in its main mirror.
describe how Hubble's problem was solved|In 1993, astronauts installed corrective optics on Hubble, after which it produced sharp images.|4
emphasize how productive Hubble has been|Hubble has made more than 1.5 million observations.
specify when Hubble was launched|The Hubble Space Telescope was launched in 1990.
present the quality of Hubble's images after the repair|After the repair, Hubble produced sharp images.
@ Honey can last for thousands of years without spoiling. // Archaeologists found honey in ancient Egyptian tombs that was still edible. // Honey has very little water. // Bacteria cannot grow without enough water. // Honey is also slightly acidic, which further prevents spoiling.
make a claim about honey's long shelf life|Honey can last for thousands of years without spoiling.
present evidence of honey's long shelf life|Honey found in ancient Egyptian tombs was still edible.
explain why bacteria cannot grow in honey|Because honey has very little water, bacteria cannot grow in it.|4
explain an additional reason honey resists spoiling|Honey is slightly acidic, which further prevents it from spoiling.
explain what bacteria need to grow|Bacteria cannot grow without enough water.
@ Ballet and hip-hop are both forms of dance. // Ballet developed in European royal courts in the 1500s. // Hip-hop dance developed in New York City in the 1970s. // Ballet emphasizes graceful, upright movement. // Hip-hop often includes movements close to the ground.
emphasize a difference in the origins of ballet and hip-hop|Ballet developed in European royal courts in the 1500s, while hip-hop dance developed in New York City in the 1970s.|4
emphasize a difference in the movement styles|Ballet emphasizes graceful, upright movement, whereas hip-hop often includes movements close to the ground.|3
emphasize a similarity between ballet and hip-hop|Ballet and hip-hop are both forms of dance.
describe a feature of hip-hop movement|Hip-hop dance often includes movements close to the ground.
specify where hip-hop dance developed|Hip-hop dance developed in New York City in the 1970s.
@ Some scientists thought that plants could not sense sound. // Botanist Leah Shapiro played recordings of caterpillars chewing to plants. // Plants that heard the recordings produced more chemicals that defend against insects. // Plants that heard wind sounds did not. // Shapiro concludes that plants can respond to specific sounds.
emphasize how Shapiro's findings challenge an earlier view|Although some scientists thought plants could not sense sound, Shapiro's results suggest that plants can respond to specific sounds.|4
describe Shapiro's method|Shapiro played recordings of caterpillars chewing to plants.
present the plants' response to chewing sounds|Plants that heard chewing sounds produced more chemicals that defend against insects.
present the plants' response to wind sounds|Plants that heard wind sounds did not produce more defensive chemicals.
present Shapiro's conclusion|Shapiro concludes that plants can respond to specific sounds.
@ The Inca built a road network of about 40,000 kilometers. // The roads crossed mountains, deserts, and rain forests. // Runners carried messages along the roads in relays. // A message could travel 240 kilometers in a day. // Parts of the road network are still used today.
emphasize the size of the Inca road network|The Inca built a road network that stretched about 40,000 kilometers.
emphasize the variety of terrain the roads crossed|Inca roads crossed mountains, deserts, and rain forests.
explain how messages traveled along the roads|Runners carried messages along Inca roads in relays.
emphasize how fast messages could travel|A message could travel 240 kilometers in a day on Inca roads.
present the roads' lasting use|Parts of the Inca road network are still used today.
@ Researchers studied whether green space affects mental health. // They surveyed 10,000 adults in the Netherlands. // People who lived within 1 kilometer of a park reported less stress. // The effect was strongest for people with low incomes. // The researchers recommend building parks in low-income neighborhoods.
present the research question|Researchers studied whether green space affects mental health.
describe the size and location of the survey|The researchers surveyed 10,000 adults in the Netherlands.
present the main finding|People who lived within 1 kilometer of a park reported less stress.
emphasize which group benefited most|The link between parks and lower stress was strongest for people with low incomes.
present the researchers' recommendation|The researchers recommend building parks in low-income neighborhoods.
@ Writer Chinua Achebe was born in Nigeria in 1930. // His novel Things Fall Apart was published in 1958. // The novel portrays Igbo society before and during British colonization. // It has been translated into more than 50 languages. // It is one of the most widely read African novels.
introduce Achebe to an audience unfamiliar with him|Chinua Achebe, born in Nigeria in 1930, was the author of the novel Things Fall Apart.
describe the subject of Things Fall Apart|Things Fall Apart portrays Igbo society before and during British colonization.
emphasize the novel's international reach|Things Fall Apart has been translated into more than 50 languages.
emphasize the novel's popularity|Things Fall Apart is one of the most widely read African novels.
specify when Things Fall Apart was published|Achebe's novel Things Fall Apart was published in 1958.
`,3);
assign([['00bb356a',1],['02527f43',1],['064c8999',1],['0778b4ac',1],['13f36b03',1],['1792fa73',1],['1e366fd3',1],['21386a27',1],['25a197dd',1],['25adba4e',1],['264e7415',1],['3067723b',1],['3150021d',1],['4b376902',1],['4c45c8af',1],['4e063114',1],['54227b8e',1],['54f29331',1],['5969c7b3',1],['5a2a4b36',1],['67c8c2bf',1],['6b5bc97d',1],['742695d7',1],['75560b0b',1],['79c6a01e',1],['7f2781fd',1],['878f835a',1],['8b2636ee',1],['9922b364',1],['a3204ab0',1],['af76771f',1],['b5cd28a7',1],['bc930940',1],['c32e1ecb',1],['c6645cab',1],['ca4ff52d',1],['d2b52c50',1],['d436a2b2',1],['e2693197',1],['e3484c07',1],['e3bbf2bf',1],['e887dab1',1],['eaded344',1],['eae29760',1],['00460c13',2],['04397a63',2],['0f64ded3',2],['10cd0327',2],['113f16da',2],['114bbce6',2],['14037904',2],['146233fc',2],['1469d23a',2],['164a32e7',2],['16631d34',2],['17ec916d',2],['1b94a80a',2],['1bb4aec8',2],['1c60119d',2],['207d4836',2],['23da9791',2],['24014c3f',2],['25755def',2],['259d16ac',2],['28a46cb0',2],['296801d2',2],['2b89bfe5',2],['2bf05ae9',2],['2c7dced2',2],['31ac4d2c',2],['34e1124f',2],['35507eba',2],['3c925481',2],['3ea7372e',2],['4223d4a6',2],['441f0505',2],['45eaf7fb',2],['48d0bb34',2],['49fe306b',2],['4b99b481',2],['4c26f18a',2],['4c43bf61',2],['4f9ee1dc',2],['5144d7df',2],['539abc58',2],['54c1b2dd',2],['56cad44a',2],['570dd854',2],['58281fc4',2],['5888712f',2],['5a5e22b5',2],['5bb7dc03',2],['5bbb91cc',2],['5d3177aa',2],['61c0f7b3',2],['6249b173',2],['6351062d',2],['63a4fa29',2],['64e88c58',2],['6c9df5d1',2],['6d4dd7da',2],['6de02dfa',2],['70538b9a',2],['7298633c',2],['72ae9bca',2],['74149724',2],['7572131d',2],['75e4bcbe',2],['77e3b3b3',2],['7aac173e',2],['7c9d0e38',2],['7fa2b1ee',2],['7fd39a42',2],['804928b6',2],['81315093',2],['835b101b',2],['8432a140',2],['84e108cf',2],['85c0c0f0',2],['86b78078',2],['88308a39',2],['883493d5',2],['92dec236',2],['94cb8720',2],['94f48106',2],['94f4eecb',2],['99183985',2],['9e2d4ef7',2],['a0da8114',2],['a1955620',2],['a1ca7ec4',2],['a4366255',2],['a86c0b1b',2],['a9b631bd',2],['aa7e10d0',2],['aec8d3e8',2],['afec1a70',2],['b30aea2b',2],['b46e0c8a',2],['b98b8f64',2],['ba263620',2],['bb275f0d',2],['bb43fc3c',2],['bc56170b',2],['bce57278',2],['bfad4508',2],['c0f5be06',2],['c3b854fa',2],['c92ea686',2],['ce282575',2],['d6dec50e',2],['d7c5388f',2],['d7f31e68',2],['d8aa8ba2',2],['d9d314d9',2],['db3ad406',2],['dd11e5ab',2],['dede8260',2],['e1453c88',2],['e2d97f10',2],['e2eb70b9',2],['e6b57c9b',2],['e876e395',2],['ed80971c',2],['ef3c2812',2],['efa2be4f',2],['efc19153',2],['f1631638',2],['f1d8550e',2],['f2f6009b',2],['f4b63a04',2],['f6d454c1',2],['f9f906d3',2],['fb3abe38',2],['fbffb352',2],['fdd9a360',2],['ff3865b3',2],['ff8d2125',2],['07456405',3],['0acc26b2',3],['0b101671',3],['0fab0c90',3],['1773fa73',3],['19b08ead',3],['1d79a59d',3],['2c61e0b9',3],['39ccb463',3],['3b02e88a',3],['3dcc7140',3],['3fa48bf3',3],['459df2ba',3],['5222ffab',3],['5645f119',3],['56b000d0',3],['5b8b69a2',3],['5fa51c86',3],['622a351d',3],['796c9885',3],['7d5c32e6',3],['7f5715e4',3],['87d34a39',3],['8d1ddd1b',3],['8e9e473d',3],['8fe4f4ab',3],['9336f63b',3],['9551ef8b',3],['964c6055',3],['96a86bce',3],['973632d2',3],['a4418185',3],['af88c47a',3],['b0620764',3],['b07a7634',3],['b44141cf',3],['be3363dd',3],['c34d6bff',3],['c40a1964',3],['cfade68d',3],['d4b07ce6',3],['de01ccef',3],['e8494245',3],['e98b1690',3],['ec03f090',3],['ee51ad04',3]],{1:RE,2:RM,3:RH},make);})();
