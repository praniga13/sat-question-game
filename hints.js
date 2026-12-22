/* Question-specific hints. Math: the formulas this question needs. Reading & Writing: the exact goal of the question, the relevant rule, and one wrong answer crossed out. */
(function(){
const strip=s=>String(s||'').replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' ').replace(/\s+/g,' ').trim();

/* ---------- MATH FORMULAS ---------- */
const F={
rad:['Radical and rational equations','√(A) = B → square both sides: A = B<sup>2</sup><br>a/b = c/d → cross-multiply: ad = bc','Always plug your answers back in: squaring can create fake (extraneous) solutions, and no value may make a denominator 0.'],
abs:['Absolute value','|A| = c &nbsp;→&nbsp; A = c &nbsp;or&nbsp; A = −c','Solve both equations. Sum of solutions: add the two answers.'],
circ:['Circles','C = 2πr &nbsp;·&nbsp; A = πr<sup>2</sup><br>Arc length = (θ/360)·2πr &nbsp;·&nbsp; Sector area = (θ/360)·πr<sup>2</sup><br>Radians = degrees × π/180','A full circle is 360° = 2π radians.'],
circeq:['Circle equation','(x − h)<sup>2</sup> + (y − k)<sup>2</sup> = r<sup>2</sup> &nbsp;→ center (h, k), radius r','If it is not in this form, complete the square: take half of the x-coefficient, square it, add it to both sides (same for y).'],
pyth:['Right triangles','a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup> (c = hypotenuse)<br>45-45-90: x, x, x√2 &nbsp;·&nbsp; 30-60-90: x, x√3, 2x','Common triples: 3-4-5, 5-12-13, 8-15-17 (and their multiples).'],
trig:['SOH CAH TOA','sin θ = opp/hyp &nbsp;·&nbsp; cos θ = adj/hyp &nbsp;·&nbsp; tan θ = opp/adj<br>sin x° = cos(90 − x)°','In a right triangle the two acute angles add to 90°, so the sine of one equals the cosine of the other.'],
quad:['Quadratics','x = [−b ± √(b<sup>2</sup> − 4ac)] / 2a<br>Discriminant b<sup>2</sup> − 4ac: &gt;0 two solutions · =0 one · &lt;0 none<br>Sum of roots = −b/a &nbsp;·&nbsp; Product = c/a','Try factoring first; use the formula when it does not factor nicely.'],
vertex:['Parabolas','Vertex form y = a(x − h)<sup>2</sup> + k &nbsp;→ vertex (h, k)<br>Standard form vertex: x = −b / 2a<br>a &gt; 0 opens up (minimum) · a &lt; 0 opens down (maximum)','The vertex x-value is halfway between the two x-intercepts.'],
expo:['Exponential models','y = a(1 + r)<sup>t</sup> growth &nbsp;·&nbsp; y = a(1 − r)<sup>t</sup> decay<br>a = starting value, base = growth factor','Base 0.80 means it keeps 80% each period, a 20% decrease. Base 1.05 means a 5% increase per period.'],
expr:['Exponent and factoring rules','x<sup>a</sup>·x<sup>b</sup> = x<sup>a+b</sup> &nbsp;·&nbsp; x<sup>a</sup>/x<sup>b</sup> = x<sup>a−b</sup> &nbsp;·&nbsp; (x<sup>a</sup>)<sup>b</sup> = x<sup>ab</sup> &nbsp;·&nbsp; x<sup>1/n</sup> = ⁿ√x<br>a<sup>2</sup> − b<sup>2</sup> = (a − b)(a + b) &nbsp;·&nbsp; (a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>','To check equivalence fast, plug the same small number (like x = 2) into the question and each choice.'],
pct:['Percents','part = (p/100) × whole<br>% change = (new − old) / old × 100<br>Increase by p%: × (1 + p/100) · Decrease by p%: × (1 − p/100)','Two changes in a row multiply: up 20% then down 20% is × 1.2 × 0.8 = × 0.96, not back to the start.'],
ratio:['Ratios, rates, units','a/b = c/d → ad = bc (cross-multiply)<br>distance = rate × time<br>Unit conversion: multiply by fractions that equal 1, e.g. (60 min / 1 hr)','Write the units next to every number; they should cancel to the unit the question asks for.'],
slope:['Slope','m = (y<sub>2</sub> − y<sub>1</sub>) / (x<sub>2</sub> − x<sub>1</sub>)<br>Parallel lines: same slope · Perpendicular: slopes multiply to −1','Slope = rate of change = how much y changes when x goes up by 1.'],
line:['Lines','y = mx + b (m = slope, b = y-intercept)<br>Point-slope: y − y<sub>1</sub> = m(x − x<sub>1</sub>)<br>Ax + By = C: x-intercept = C/A, y-intercept = C/B, slope = −A/B','For a linear f: f(a) = b means the point (a, b) is on the line.'],
sys:['Systems of equations','Elimination: add/subtract the equations to cancel a variable.<br>Substitution: solve one equation for a variable, plug into the other.<br>Infinitely many solutions: equations are multiples of each other<br>No solution: same slope, different intercept','For "what value of k", make the coefficients proportional and compare constants.'],
lin1:['Linear equations','Do the same operation to both sides.<br>No solution: same x-coefficient, different constants (e.g. 6x − 36 = 6x − 35)<br>Infinitely many: both sides identical','If the question asks for an expression like 24x − 24, look for a shortcut: it might be a multiple of something already given.'],
ineq:['Inequalities','Multiply or divide by a negative → flip the sign<br>"at least" ≥ · "at most / no more than" ≤ · "more than" &gt; · "fewer than" &lt;','Test a point: plug a choice\'s numbers into the inequality to see if it works.'],
func:['Function notation','f(a): replace every x with a<br>f(x) = c: set the expression equal to c and solve for x<br>g(x) = f(x) + k shifts up k · f(x − h) shifts right h','A table or graph point (a, b) means f(a) = b.'],
mean:['Center and spread','Mean = sum ÷ count → sum = mean × count<br>Median = middle value when sorted (average the two middles if even count)<br>Range = max − min · Standard deviation = how spread out values are from the mean','An outlier moves the mean much more than the median.'],
prob:['Probability','P(A) = favorable outcomes / total outcomes<br>P(A given B) = (number in A and B) / (number in B)<br>P(not A) = 1 − P(A)','With a two-way table, "given B" means only look at the B row or column as your total.'],
moe:['Sample statistics','Plausible range = estimate ± margin of error<br>Larger random sample → smaller margin of error','Results only apply to the population that was randomly sampled.'],
study:['Studies and experiments','Random assignment to groups → you can conclude cause and effect<br>Random sampling from a population → you can generalize to that population<br>Neither → only an association for the people studied','Check both things separately: how were people chosen, and how were they put in groups?'],
scatter:['Models and scatterplots','Line of best fit y = mx + b: m = predicted change in y per 1 unit of x, b = predicted y when x = 0<br>Residual = actual − predicted','"Predicted" or "estimated" means use the model, not the data point.'],
area:['Area and volume','Rectangle lw · Triangle ½bh · Circle πr<sup>2</sup> · Trapezoid ½(b<sub>1</sub> + b<sub>2</sub>)h<br>Prism lwh · Cylinder πr<sup>2</sup>h · Cone ⅓πr<sup>2</sup>h · Sphere ⁴⁄₃πr<sup>3</sup> · Pyramid ⅓lwh<br>Scale lengths by k → area × k<sup>2</sup>, volume × k<sup>3</sup>','These formulas are on the SAT reference sheet, but knowing them saves time.'],
angles:['Lines, angles, triangles','Triangle angles sum to 180° · Straight line = 180° · Vertical angles are equal<br>Parallel lines cut by a transversal: corresponding/alternate angles equal, same-side angles sum to 180°<br>Similar triangles: corresponding sides are proportional','Polygon interior angle sum = (n − 2) × 180°.']
};
/* keyword rules, most specific first */
const R=[
['abs',/\|/],
['rad',/√|\/ ?\( ?[a-z]|\d ?\/ ?[a-z]\b/i],
['circeq',/\( ?x ?(?:[−+-] ?\d*)?\)\^2 ?\+ ?\( ?y|x\^2 ?\+ ?y\^2|center of the circle|circle in the xy/i],
['circ',/circle|radius|diameter|\barcs?\b|sector|radian|circumference/i],
['trig',/\b(sin|cos|tan)\b|sine|cosine|tangent/i],
['pyth',/right triangle|hypotenuse|\blegs?\b/i],
['vertex',/vertex|parabola|\)\^2 ?[+−-] ?\d|maximum|minimum|−16 ?t/i],
['quad',/\^2|quadratic|real solution|zeros|roots/i],
['expo',/\( ?b ?\) ?\^|\(\d?\.\d+\)\^|\d\.\d+\)\s*\^|exponential|doubles|half-life|each year by|per year by|decay|% (each|every|per)|compounded|triples/i],
['moe',/margin of error|confidence|plausible/i],
['study',/randomly assigned|random assignment|experiment|observational|cause/i],
['prob',/probability|chance|at random|selected/i],
['scatter',/best fit|scatterplot|predicted|residual/i],
['mean',/mean|median|average|range|standard deviation|data set|outlier/i],
['area',/area|volume|cube|cylinder|sphere|cone|prism|pyramid|surface|rectangle|square/i],
['angles',/angle|degrees|°|parallel lines|isosceles|equilateral|similar|polygon|triangle/i],
['pct',/percent|%/i],
['sys',/system|both equations|solution \(x, ?y\)/i],
['lin1',/how many solutions|no solution|infinitely many/i],
['ineq',/inequalit|≤|≥|at least|at most|no more than|fewer than|greater than|less than/i],
['slope',/slope|parallel|perpendicular|rate of change/i],
['line',/intercept|line|linear function|defines f|xy-plane/i],
['ratio',/ratio|rate|per |miles|hours|minutes|unit|convert|proportion|inches|feet|meters|gallons/i],
['func',/\b[fgh] ?\(/i],
['expr',/\d\^ ?[a-z]|equivalent|expression|factor|expand|simplif/i]
];
const SK={
'Linear equations in one variable':['lin1','abs'],
'Linear functions':['line','slope','func'],
'Linear equations in two variables':['line','slope'],
'Systems of two linear equations in two variables':['sys','lin1'],
'Linear inequalities in one or two variables':['ineq','line'],
'Nonlinear functions':['expo','vertex','func'],
'Nonlinear equations in one variable and systems of equations in two variables':['quad','rad','sys'],
'Equivalent expressions':['expr'],
'Ratios, rates, proportional relationships, and units':['ratio'],
'Percentages':['pct'],
'One-variable data: distributions and measures of center and spread':['mean'],
'Two-variable data: models and scatterplots':['scatter','slope'],
'Probability and conditional probability':['prob'],
'Inference from sample statistics and margin of error':['moe'],
'Evaluating statistical claims: observational studies and experiments':['study'],
'Area and volume':['area'],
'Lines, angles, and triangles':['angles','pyth'],
'Right triangles and trigonometry':['trig','pyth'],
'Circles':['circ','circeq']
};
function mathKeys(q){
  const t=strip(q.p)+' '+strip(q.q),def=SK[q.k]||[];
  const hits=R.filter(([,re])=>re.test(t)).map(([k])=>k);
  const order=hits.length?[...hits.filter(k=>def.includes(k)),...hits.filter(k=>!def.includes(k))]:def;
  return [...new Set(order)].slice(0,2);
}
function mathHint(q){
  const ks=mathKeys(q);
  return `<div class="tip hint"><b>📐 Formula hint</b>${ks.map(k=>{const[f0,f1,f2]=F[k];return `<div class="fcard"><i>${f0}</i><div class="fm">${f1}</div><p>${f2}</p></div>`}).join('')}</div>`;
}

/* ---------- READING & WRITING ---------- */
function goal(q){
  const s=strip(q.q),p=strip(String(q.p||'').replace(/<table[\s\S]*?<\/table>/g,' '));
  let m;
  if((m=s.match(/student wants to ([^.?]+)/i)))return `The student wants to <b>${m[1]}</b>. The right choice must do exactly that. Choices that are true but do something else are traps.`;
  if((m=s.match(/(support|weaken|illustrate|challenge)[^?]*?(claim|hypothesis|conclusion|argument|statement|assertion|prediction)/i))){
    const sents=p.split(/(?<=[.!?])\s+/);const c=sents.reverse().find(x=>/claim|hypothes|argue|conclu|suggest|propos|predict|notes|believe/i.test(x))||'';
    return `Your job: find the choice that would <b>${m[1].toLowerCase()}</b> the ${m[2].toLowerCase()}.${c?` The ${m[2].toLowerCase()} is: <span class="claim">"${c.slice(0,260)}"</span>`:''} Match its exact wording, not just its topic.`;
  }
  if(/Text 2/.test(s)&&/Text 1/.test(p))return 'First put each text\'s main claim in your own words. Then ask: does Text 2 agree, disagree, or add a "but only if..." to Text 1? Pick the choice that matches that relationship.';
  if(/most nearly mean|word or phrase/i.test(s))return 'Cover the choices. Use the clue words around the blank to predict your own word, then find the closest match. Check its tone and strength, too.';
  if(/transition/i.test(s))return 'Read the sentence before the blank and the sentence after it. Name their relationship: contrast, cause → effect, example, addition, or sequence. Then pick the transition word for that relationship.';
  if(/function|structure|purpose/i.test(s))return 'Ask "why did the author write this?" Give it a 2-word job (claim, example, contrast, concession, result). The right choice describes that job and nothing extra.';
  if(/most logically completes/i.test(s))return 'Find what the passage has already proven. The right completion follows directly from those facts without adding new assumptions. Watch for choices that go too far.';
  if(/table|graph|data/i.test(s))return 'Find the exact claim in the last sentence, then find the data that proves it. A choice can be true from the table and still not prove that claim.';
  if(/main idea|main purpose|best states/i.test(s))return 'Sum up the passage in one sentence before looking at choices. Reject choices that are too narrow (one detail) or too broad (more than the passage covers).';
  return 'Put the question in your own words before reading the choices, then find the line in the text that proves your answer.';
}
function convRule(q){
  const c=(q.c||[]).map(strip),all=c.join(' ');
  const out=[];
  const punct=()=>{
    out.push('<b>Semicolon ;</b> joins two complete sentences (or separates list items that already have commas).');
    if(/:/.test(all))out.push('<b>Colon :</b> must follow a complete sentence; it introduces an explanation, example, or list.');
    out.push('<b>Comma alone</b> cannot join two complete sentences. That is a comma splice.');
    if(/—|–/.test(all))out.push('<b>Dashes</b> come in pairs around extra info, like a pair of commas. Don\'t mix a dash with a comma.');
    if(/\b(however|therefore|moreover|thus|instead|nevertheless|rather|meanwhile)\b/i.test(all))out.push('<b>However / therefore / rather...</b> between two sentences need a semicolon or period before and a comma after: "...; however, ..."');
    out.push('Never put a single comma between a subject and its verb, or between a verb and its object.');
  };
  if(q.k==='Boundaries')punct();else{
    const first=c.map(x=>x.split(' ')[0].toLowerCase());
    if(c.every(x=>x.split(' ').length>3)&&new Set(first).size>1){out.push('<b>Modifiers:</b> an opening phrase like "Walking home, ..." must be followed right away by the person or thing doing it. Ask: who or what is doing the action in the intro phrase?')}
    else{
    if(/'s|s'|\bits\b|\bit's\b|\btheir\b|\bthey're\b/i.test(all))out.push('<b>Apostrophes:</b> \'s = one owner, s\' = plural owners. Its = belonging to it; it\'s = it is. No apostrophe for a plain plural.');
    if(c.some(x=>/ing\b|^to |having /.test(x))&&c.some(x=>!/ing\b|^to |having /.test(x)))out.push('<b>Complete verbs:</b> every sentence needs a real main verb. An -ing word or "to ___" can\'t be the main verb on its own. Find the subject, then check whether it has a verb yet.');
    const sva=(/\bis\b/.test(all)&&/\bare\b/.test(all))||(/\bwas\b/.test(all)&&/\bwere\b/.test(all))||(/\bhas\b/.test(all)&&/\bhave\b/.test(all))||(/\bdoes\b/.test(all)&&/\bdo\b/.test(all));
    const tense=/\bwill\b|\bhad\b|\bwould\b|ed\b/.test(all);
    if(tense)out.push('<b>Tense:</b> look at the other verbs and time words ("in 1920", "currently", "by next year"). Match that time frame.');
    if(sva||!tense&&!out.length&&c.some(x=>/s$/.test(x))&&c.some(x=>!/s$/.test(x)))out.push('<b>Subject-verb agreement:</b> find the real subject. Skip prepositional phrases like "of the..." and extra info between commas. Singular subject → singular verb.');
    if(/\b(it|they|them|this|these|he|she|him|her|me|I|myself|who|whom)\b/.test(all)&&!out.length)out.push('<b>Pronouns:</b> find what the pronoun replaces. Singular noun → it/its; plural noun → they/their. Subjects use I/he/she/they/who; objects (after a verb or a word like "to", "with", "for") use me/him/her/them/whom.');
    if(!out.length&&/[;:,—–]/.test(all))punct();
    }
  }
  return out.length?`<ul class="rules">${out.slice(0,4).map(x=>`<li>${x}</li>`).join('')}</ul>`:'';
}
function rwHint(q){
  const conv=q.d==='Standard English Conventions';
  const body=conv?`<p>Look at how the choices differ; that tells you which rule is being tested.</p>${convRule(q)}`:`<p>${goal(q)}</p>`;
  return `<div class="tip hint"><b>🔎 Hint · ${q.k}</b>${body}${q.c?'<p class="xnote">One wrong answer has been crossed out for you.</p>':''}</div>`;
}
window.HINT=q=>q.s==='m'?mathHint(q):rwHint(q);
window.HINT_KEYS=mathKeys;
})();
