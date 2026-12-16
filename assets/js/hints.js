// ~ indiciile pentru fiecare activitate, cate trei, de la cel mai vag la cel mai clar.
// ~ site.js le pune sub raspunsul activitatii; "at" spune dupa ce element apar, altfel apar la sfarsitul activitatii
window.INDICII = {
"algorithms/condition-lab": [
 {at: "#fb1", h: ["Decide YES or NO for each condition on its own first.",
  "AND needs both to be YES. OR needs at least one. NOT flips the answer.",
  "For the challenges, work from the inside out: do the NOT first, then the AND or OR."]},
 {at: "#fb2", h: ["Go through the four rows one at a time: 0 0, 0 1, 1 0, 1 1.",
  "If you ticked NOT, flip B first, then use the operator.",
  "AND gives 1 in one row only. OR gives 0 in one row only."]}],
"algorithms/decomposition-and-abstraction-sort": [
 {at: "#f1", h: ["Read the names of the parts first. Each small task belongs to exactly one of them.",
  "Ask: when would this task happen? At the start, in the middle or at the end?",
  "If two parts seem to fit, choose the one whose name describes what the task produces."]},
 {at: "#f2", h: ["Abstraction means leaving out the details that do not change the result.",
  "For each detail, ask: would the program give a different answer without it?",
  "Colours, names and looks are usually not needed. Numbers the program calculates with usually are."]}],
"algorithms/flowchart-tracer": [
 {at: "#sFb", h: ["Each shape has one job: start or stop, input or output, a process, or a decision.",
  "A decision is the only shape with two ways out, Yes and No.",
  "Ovals start and stop, parallelograms are input and output, rectangles are processes, diamonds are decisions."]}],
"algorithms/search-race": [
 {at: "#binFb", h: ["Binary search always checks the middle card of the cards that are still in play.",
  "If the middle card is too small, the target must be to its right. If it is too big, it must be to its left.",
  "Each check throws away half of the cards, so 128 cards need at most 8 checks."]}],
"algorithms/spot-the-bug": [
 {at: "#fb", h: ["Syntax errors stop the program before it starts. Runtime errors crash it while it runs. Logic errors give the wrong answer.",
  "Look for missing colons, brackets or quote marks first. Then look at comparisons like > and >=.",
  "Run the program in your head with one example value. Where does it first go wrong?"]}],
"algorithms/validation-lab": [
 {at: "#tFb", h: ["Normal data is clearly allowed. Erroneous data is clearly not allowed.",
  "Boundary data sits right on the edge: the smallest or biggest value that is still allowed, or the first one that is not.",
  "Find the limits in the rule first, for example 13 to 19. Then 13 and 19 are boundary values."]},
 {at: "#cFb", h: ["A presence check makes sure something was typed. A range check makes sure a number is between two limits.",
  "A length check counts characters. A type check makes sure it is the right kind of data, such as a whole number.",
  "A format check looks at the pattern, for example a @ in an email address."]}],
"algorithms/leading-zero-checker": [
 {h: ["A part of the time needs a leading zero when it is less than 10.",
  "To split a total of seconds: hours = total DIV 3600, then minutes = what is left DIV 60, then seconds = what is left.",
  "Try 3,725 seconds: that is 1 hour, 2 minutes and 5 seconds, so 01:02:05."]}],
"algorithms/remainder-machine": [
 {h: ["DIV gives the whole number of times something fits. MOD gives what is left over.",
  "3,600 seconds make one hour and 60 seconds make one minute.",
  "Predict 3,600 first: 3600 DIV 3600 = 1 hour, and 3600 MOD 3600 = 0 seconds left over."]}],
"computer-systems/caesar-cipher-wheel": [
 {h: ["A Caesar cipher moves every letter the same number of places along the alphabet.",
  "To crack a message, look at the letter chart: in English, E, T and A are the most common letters.",
  "Try every key and read each line. Only one of them will be real English."]}],
"computer-systems/cpu-cycle-stepper": [
 {at: "#fb1", h: ["The cycle is always fetch, then decode, then execute.",
  "During FETCH the PC goes up by 1, so it points at the next instruction.",
  "LOAD copies a number into the ACC, ADD adds to the ACC, STORE copies the ACC into memory."]},
 {at: "#fb2", h: ["Change only one thing, then predict before you run it.",
  "Think about what the PC does after each fetch. What if it stopped going up?",
  "Compare the trace table with the normal run. Which row is the first to be different?"]},
 {at: "#fb3", h: ["Plan on paper: which numbers do you need to load, add and store?",
  "A program usually starts with LOAD, does its work with ADD, and saves the result with STORE.",
  "Run it, then read the trace table. Find the first row that does something you did not expect."]}],
"computer-systems/cpu-performance-lab": [
 {at: "#sfb", h: ["Clock speed helps every job. More cores only help jobs that can be split into parts.",
  "Cache helps when the same data is used again and again.",
  "Ask: can this job be done by several cores at the same time, or must it go one step after another?"]}],
"computer-systems/expression-circuit-table-match": [
 {at: "#fb1", h: ["Read the expression from the inside out. Brackets and NOT come first.",
  "Match the last operation in the expression with the last gate before the output.",
  "Check each input: does it go into the right gate in the circuit?"]},
 {at: "#fb2", h: ["Work out the output for one row at a time, for example A = 1, B = 0.",
  "Start with the row where all inputs are 1. It rules out most of the tables.",
  "AND gives 1 only when both inputs are 1. OR gives 0 only when both are 0. XOR gives 1 when they are different."]}],
"computer-systems/full-adder-workshop": [
 {at: "#pfb", h: ["Count how many of A, B and Carry in are 1.",
  "0 ones gives 00, 1 one gives 01, 2 ones give 10, 3 ones give 11.",
  "The left digit is CARRY OUT and the right digit is SUM."]},
 {at: "#rfb", h: ["Always start with the right-hand column.",
  "Add the two bits and the carry from the column before.",
  "Write the SUM bit under the column and pass the CARRY to the next column on the left."]},
 {at: "#yfb", h: ["Add the right-hand column first, then the left-hand column with the carry.",
  "1 + 1 is 10 in binary: write 0 and carry 1.",
  "Check your answer in denary: the binary answer must be worth the same."]}],
"computer-systems/gate-switchboard": [
 {at: "#g2fb", h: ["Say the rule of the gate out loud before you answer.",
  "AND: both on. OR: at least one on. XOR: exactly one on. NOT: the opposite.",
  "NAND and NOR are AND and OR with the answer flipped."]},
 {at: "#m3fb", h: ["Test all four rows: 0 0, 0 1, 1 0 and 1 1.",
  "Look at the 1 1 row first. It tells AND, OR and XOR apart.",
  "Then look at the 0 0 row. It tells NAND and NOR apart from the others."]}],
"computer-systems/logic-circuit-builder": [
 {at: "#fb", h: ["Find the rows of the target where Q is 1. What do they have in common?",
  "If Q is 1 in only one row, you probably need AND gates. If Q is 0 in only one row, think OR.",
  "Change one gate at a time and watch which rows of Q change."]}],
"computer-systems/memory-hierarchy-race": [
 {at: "#dFb", h: ["Cache is tiny but very fast. RAM is bigger and slower. An SSD or a hard disk is the biggest and the slowest.",
  "If the computer keeps waiting for the SSD or hard disk, there is probably not enough RAM.",
  "If the same small data is used again and again, a bigger cache is the answer."]}],
"computer-systems/network-topology-lab": [
 {h: ["Break one cable and send a message. Who can still talk to whom?",
  "In a star, everything goes through the switch. In a bus, everything shares the backbone.",
  "A mesh has more than one path, so breaking one cable rarely stops a message."]}],
"computer-systems/packet-journey": [
 {at: "#fb", h: ["Think about what has to happen first: you need the address of the server before you can send to it.",
  "The DNS server turns a name like a website address into an IP address.",
  "Routers pass the packet across the internet until it reaches the web server."]}],
"computer-systems/packet-switching-lab": [
 {h: ["Every packet has a header with the sender, the receiver and its number.",
  "Packets can take different routes, so they can arrive in any order.",
  "The numbers in the headers let the receiver put the message back together."]}],
"computer-systems/phishing-red-flag-spotter": [
 {h: ["Look at who really sent it: check the email address, not just the name.",
  "Look at where the link really goes, and whether it asks for a password or a payment.",
  "Rushing you, threats and prizes you did not enter are all red flags."]}],
"computer-systems/register-walkthrough": [
 {at: "#wFb", h: ["The PC holds the address of the next instruction.",
  "The MAR holds an address to read or write. The MDR holds the data that moves to or from memory.",
  "The CIR holds the instruction being decoded, and the ACC holds the result of calculations."]}],
"computer-systems/sql-query-builder": [
 {at: "#fb2", h: ["Start with SELECT, then the columns you want, then FROM films.",
  "Add WHERE to pick rows, for example WHERE year > 2000. Text needs quote marks.",
  "Add ORDER BY at the end to sort, with DESC for biggest first."]}],
"computer-systems/storage-chooser": [
 {at: "#cFb", h: ["Think about what matters most for the job: speed, size, cost, or being carried around.",
  "Solid state is fast and tough. Magnetic is cheap for very large amounts. Optical is cheap to post and share.",
  "If it moves around a lot, avoid storage with moving parts."]}],
"computer-systems/switch-and-gate-lab": [
 {h: ["In series, the current must go through both switches.",
  "In parallel, the current can take either path.",
  "Series behaves like AND. Parallel behaves like OR."]}],
"computer-systems/threats-and-defences": [
 {at: "#fb1", h: ["Look for the key word: was someone tricked, was software installed, were many requests sent, or was code typed into a form?",
  "Tricking people is social engineering, such as phishing. Malware is harmful software.",
  "Brute-force tries many passwords. Denial of service floods a server. SQL injection types code into a form box."]},
 {at: "#fb2", h: ["Match the defence to how the attack works.",
  "People who are tricked need training. Malware needs anti-malware and updates.",
  "Password attacks are stopped by strong passwords and lockouts. SQL injection is stopped by checking what is typed into forms."]}],
"computer-systems/truth-table-builder": [
 {h: ["Work out the brackets and the NOTs first, then the AND, then the OR.",
  "Write the in-between results on paper for each row, for example the value of NOT B.",
  "Still stuck? Press Show one row and compare it with your own working."]}],
"data-representation/binary-addition-and-overflow": [
 {at: "#fb", h: ["Start with the right-hand column and move left.",
  "0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 0 carry 1, and 1 + 1 + 1 = 1 carry 1.",
  "If a carry comes out of the left-hand column, the answer does not fit in 8 bits. That is an overflow."]}],
"data-representation/hex-colour-lab": [
 {at: "#decfb", h: ["Split the code into three pairs: red, green and blue.",
  "00 means none of that colour and FF means the most.",
  "The biggest pair wins: FF0000 is red, 00FF00 is green, FFFF00 is red plus green, which is yellow."]},
 {at: "#matchfb", h: ["Fix one colour at a time: red, then green, then blue.",
  "If the target looks lighter, all three pairs need to go up.",
  "The first digit of each pair matters 16 times more than the second, so change it first."]}],
"data-representation/hex-converter": [
 {at: "#rfb", h: ["Each hex digit is exactly 4 bits.",
  "A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.",
  "For hex to denary: first digit × 16, plus the second digit."]}],
"data-representation/huffman-tree-builder": [
 {at: "#fb", h: ["Always join the two nodes with the smallest counts.",
  "The new node's count is the two counts added together.",
  "Letters that appear most end up near the top, so they get the shortest codes."]}],
"data-representation/image-file-size": [
 {at: "#pfb", h: ["Pixels = width × height.",
  "Bits = pixels × colour depth. Bytes = bits ÷ 8.",
  "For KB, divide the bytes by 1,000. For the colour depth, find how many bits give enough colours: 2 bits give 4, 3 bits give 8, 4 bits give 16."]}],
"data-representation/image-formats-lab": [
 {at: "#fb3", h: ["Photos with lots of colours suit JPEG.",
  "Drawings, logos and screenshots with sharp edges suit PNG.",
  "Anything that must keep every pixel exactly, or needs a see-through background, needs a lossless format."]}],
"data-representation/negative-binary-lab": [
 {at: "#pfb", h: ["The left bit is worth −128. All the other bits are positive, as usual.",
  "To make a negative number: write the positive number in 8 bits, flip every bit, then add 1.",
  "For a subtraction, add the negative number and ignore any carry out of the left bit."]}],
"data-representation/pixel-bits-lab": [
 {at: "#pzfb", h: ["Read the bits from left to right, one pixel at a time.",
  "With 1 bit per pixel, 1 is one shade and 0 is the other. With 2 bits, read the bits in pairs.",
  "Count across each row before you move down to the next row."]}],
"data-representation/run-length-lab": [
 {at: "#pfb", h: ["Encode one row at a time, from left to right.",
  "Count how many pixels of the same value come in a row, then write count x value, for example 4x0.",
  "Two runs next to each other must have different values. The counts must add up to the width."]}],
"data-representation/sampling-lab": [
 {at: "#fb", h: ["The sampling rate is how many samples are taken each second. The bit depth is how many bits store each sample.",
  "Size in bits = sampling rate × bit depth × seconds. Then divide by 8 for bytes.",
  "Doubling the rate or the bit depth doubles the file size."]}],
"data-representation/shift-lab": [
 {at: "#fb2", h: ["A left shift by 1 doubles the number. A right shift by 1 halves it.",
  "Shifting by 2 multiplies or divides by 4.",
  "Watch the bits that fall off the end: a 1 that falls off changes the answer."]}],
"data-representation/sound-file-size-calculator": [
 {at: "#fb", h: ["Uncompressed formats keep every sample, so they are the biggest.",
  "Lossy formats like MP3 are much smaller but lose some detail.",
  "Lossless formats are smaller than uncompressed and keep every detail."]}],
"data-representation/units-ladder": [
 {at: "#qfb", h: ["Going to a bigger unit, the number gets smaller. Going to a smaller unit, it gets bigger.",
  "Each step is × or ÷ 1,000, except bits to bytes, which is 8.",
  "Count the steps between the two units, then multiply or divide once for each step."]}],
"impacts/sound-source-detective": [
 {h: ["Read each card for who made the sound and what licence it has.",
  "Keep sounds you made yourself, and sounds with a licence that allows your use.",
  "Remove sounds copied from films, games or music with no licence."]}],
"impacts/tech-law-case-files": [
 {at: "#fb", h: ["Data about people points to the data protection law.",
  "Getting into a computer or files without permission points to the computer misuse law.",
  "Copying someone's music, pictures or software points to the copyright law."]},
 {at: "#fb2", h: ["The four kinds are legal, ethical, cultural and environmental.",
  "Energy, waste and materials are environmental. Breaking a law is legal.",
  "Right and wrong, such as fairness and privacy, is ethical. How people live and get on together is cultural."]}],
"python/for-loop-list-tracer": [
 {h: ["The loop variable holds one item of the list each time round.",
  "The loop runs once for every item, from the first to the last.",
  "Write the total after each pass on paper, then compare it with the screen."]}],
"python/function-call-tracer": [
 {h: ["When a function is called, the program jumps into it with the values you passed.",
  "return sends a value back to the line that called the function.",
  "Count every call: a function can be called more than once."]}],
"python/list-index-explorer": [
 {h: ["The first item has index 0, not 1.",
  "Negative indexes count from the end: -1 is the last item.",
  "The biggest index is the length of the list minus 1. Anything bigger is an IndexError."]}],
"python/range-explorer": [
 {at: "#fb", h: ["range(start, stop) begins at start and stops before stop.",
  "range(5) is the same as range(0, 5): 0, 1, 2, 3, 4.",
  "With a step, add the step each time, and still stop before stop."]}],
"python/string-slicing-explorer": [
 {at: "#fb2", h: ["Indexes start at 0. The stop index is not included.",
  "[a:b] gives the characters from a up to b − 1. Leave a out to start at the beginning, leave b out to go to the end.",
  "Negative indexes count from the end: [-3:] gives the last three characters."]}],
"python/while-loop-tracer": [
 {at: "#fb", h: ["The condition is checked before every pass, including the first.",
  "Write the variables after every pass. The loop stops as soon as the condition is False.",
  "If nothing inside the loop changes the variables in the condition, the loop never stops."]}],
"scratch/be-the-sprite": [
 {h: ["Follow the blocks one at a time and move your finger on the grid.",
  "Turn right and turn left depend on which way the sprite faces now, not on the screen.",
  "After each turn, say the new direction out loud: up, down, left or right."]}],
"scratch/collision-and-lives-lab": [
 {h: ["A check outside a forever loop runs only once, at the start.",
  "Inside forever, the check runs again and again, so it can catch the collision.",
  "When lives reach 0, the game must stop, so that check also needs to be inside the loop."]}],
"scratch/coordinate-catch": [
 {at: "#fb", h: ["x is left and right. y is up and down. The centre is (0, 0).",
  "Right of the centre x is positive, left it is negative. Above the centre y is positive, below it is negative.",
  "The stage goes from −240 to 240 across and from −180 to 180 up and down."]}]
};
