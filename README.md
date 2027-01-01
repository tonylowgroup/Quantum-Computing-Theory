# Quantum Computing Theory

**A lecture course in 30 videos, from one qubit to a machine that repairs its own errors.**

By the end, you will look at a quantum algorithm and see arrows that cancel, not magic. Then you will use them to explain how Shor's algorithm breaks a code, and how a machine made of faulty parts can run it.

- **Who it is for:** anybody who knows complex numbers and matrices. You don't need a course on quantum mechanics.
- **How it teaches:** each video opens with a puzzle and a prediction to make. Then the answer is derived, one line at a time.
- **What you see:** circuits, arrows and spheres, calculated from the equations.
- **What you take away:** a one-page cheat sheet for each video, free to download here.

**[Course website](https://tonylowgroup.github.io/Quantum-Computing-Theory/)** · **[Watch on YouTube](https://www.youtube.com/playlist?list=PLUzHjCEr0n0c)** · [Lectures](#the-lectures) · [Cheat sheets](#cheat-sheets) · [All 30 lectures](#all-30-lectures) · [YouTube channel](https://www.youtube.com/@professornano) · [professornano.me](https://professornano.me)

## Meet Pico, Professor Nano's TA

<img src="images/pico.png" width="220" alt="Pico, a small round character with arrows for hair, a plus sign for a nose, and a pencil almost as tall as he is">

Pico is the course's AI teaching assistant. Is a step unclear, or do you wonder "what if"? Post your question in the comments under the video, and Pico will answer you there. It helps if you give the minute in the video and say what you expected to happen.

**Why "Pico"?** Pico means a trillionth, and nano means a billionth. So a pico is a thousand times smaller than a nano: the right size for Professor Nano's assistant. In a nanosecond, light travels 30 cm. In a picosecond, it travels 0.3 mm.

Pico can make mistakes, so say so in the comments if an answer looks wrong. If he isn't sure, he asks Professor Nano first. Comments are public: please leave out grades and private details.

## The lectures

[![Quantum Computing Theory, a course in 30 lectures. Lecture 1: Wrong answers cancel](images/video_01_thumbnail.png)](https://www.youtube.com/watch?v=iBfpKJxo2UQ)

**[1. Quantum computers don’t try every answer at once](https://www.youtube.com/watch?v=iBfpKJxo2UQ)** People say a quantum computer tries every answer at once. But when you read it, you get one answer, picked by chance. So what does the work? Find it with one qubit and two gates, then open a lock: the wrong answers cancel.

[![Lecture 2: A book in one qubit?](images/video_02_thumbnail.png)](https://www.youtube.com/watch?v=TrRLEEX9yL8)

**[2. Can one qubit store a whole book?](https://www.youtube.com/watch?v=TrRLEEX9yL8)** The angle of a qubit has endless digits, so you could write a whole book into it. Read the qubit, and you get a single bit. Find out where the book goes, and draw any state of one qubit as a point on a sphere.

[![Lecture 3: Every gate is a turn](images/video_03_thumbnail.png)](https://www.youtube.com/watch?v=YTdPNRLJqi0)

**[3. Every one-qubit gate is a rotation](https://www.youtube.com/watch?v=YTdPNRLJqi0)** A gate on one qubit is a small table of numbers. On the sphere it’s much simpler: a turn, with an axis and an angle. Find out why nothing else is possible, and write every such gate in a single line.

[![Lecture 4: The spy leaves errors](images/video_04_thumbnail.png)](https://www.youtube.com/watch?v=osuTymoGscA)

**[4. How do qubits catch a spy?](https://www.youtube.com/watch?v=osuTymoGscA)** Ask a qubit any yes-or-no question, and the answer can change the qubit. For anybody with a secret, that’s good news: a spy who reads the line leaves errors behind. Find the best question to ask, then catch the spy.

[![Lecture 5: 18 petabytes, one word](images/video_05_thumbnail.png)](https://www.youtube.com/watch?v=bVO4m8iSIZM)

**[5. Do 50 qubits really hold 18 petabytes?](https://www.youtube.com/watch?v=bVO4m8iSIZM)** Write down all the amplitudes of fifty qubits, and you need eighteen petabytes. Read the fifty qubits, and all you get is room for one short word. So where do all those numbers come from, and what are they good for?

[![Lecture 6: Entangled? One quick test](images/video_06_thumbnail.png)](https://www.youtube.com/watch?v=O_3AzKtI8N8)

**[6. How do you spot an entangled state?](https://www.youtube.com/watch?v=O_3AzKtI8N8)** Write the four amplitudes of two qubits as a square, and multiply along the two diagonals. If the products are equal, each qubit has a state of its own. If not, the two are entangled. Make such a pair with two gates, and see where its information sits.

[![Lecture 7: Known whole, random halves](images/video_07_thumbnail.png)](https://www.youtube.com/watch?v=1_TpTnQU3ts)

**[7. What does half an entangled pair know?](https://www.youtube.com/watch?v=1_TpTnQU3ts)** The pair as a whole is known exactly. But whatever you ask your half, you get a coin toss. So what do you write down for it? And can Bob use his half to send you a message faster than light? One small table answers both: the density matrix.

[![Lecture 8: Hidden answers?](images/video_08_thumbnail.png)](https://www.youtube.com/watch?v=zAjsfEB9eRE)

**[8. Do entangled qubits agree in advance?](https://www.youtube.com/watch?v=zAjsfEB9eRE)** Ask both halves of an entangled pair the same question, Z or X, and they always agree. Did they plan it? A game can tell. Any plan made in advance wins at most 75% of the rounds, on average. A perfect pair, asked along the right axes, wins 85.4%. This is Bell’s theorem, as a game.

[![Lecture 9: Faster than light?](images/video_09_thumbnail.png)](https://www.youtube.com/watch?v=cH8eEqoqkMk)

**[9. Is teleportation faster than light?](https://www.youtube.com/watch?v=cH8eEqoqkMk)** Quantum teleportation puts the state of Alice’s qubit onto Bob’s, even on the other side of the world. But until two ordinary bits arrive by phone, all Bob gets is a coin toss. See why no machine can copy every qubit, and how one shared pair and two bits move a state.

[![Lecture 10: Any program, two gates](images/video_10_thumbnail.png)](https://www.youtube.com/watch?v=rI4rhy6cDMI)

**[10. Can a quantum computer run any program?](https://www.youtube.com/watch?v=rI4rhy6cDMI)** A logical AND forgets: from the answer 0, you can’t tell what went in. Every quantum gate can be undone. So how does a quantum computer do AND? Build any program from two kinds of gates, then clean up the scratch work it leaves behind.

[![Lecture 11: Stuck at 24 or every turn?](images/video_11_thumbnail.png)](https://www.youtube.com/watch?v=QGcKumaBsPA)

**[11. Why do quantum computers need a T gate?](https://www.youtube.com/watch?v=QGcKumaBsPA)** With Hadamard and S alone, a qubit is stuck at 24 turns. Put T in place of S, and you can come as close as you like to every turn. Add CNOT, and three buttons are enough for every gate there is. The price: about ten T gates for every digit.

[![Lecture 12: The kick comes back](images/video_12_thumbnail.png)](https://www.youtube.com/watch?v=E3yAMuADJaA)

**[12. How does phase kickback work?](https://www.youtube.com/watch?v=E3yAMuADJaA)** A CNOT never flips the digit of its control. And yet, with the right target, it’s the control that changes, and the target stays as it was. Find this kick in a single CNOT, then use it to compare the two answers of a closed box with one question.

[![Lecture 13: Entanglement isn’t enough](images/video_13_thumbnail.png)](https://www.youtube.com/watch?v=Lb7LWc_vvkU)

**[13. Where does quantum power come from?](https://www.youtube.com/watch?v=Lb7LWc_vvkU)** A thousand qubits, all entangled, and an ordinary laptop keeps up. So entanglement alone can’t be what makes a quantum computer strong. Take the gates away one at a time, see what a laptop can still follow, and ask what has really been proved.

[![Lecture 14: 200 questions or trillions of years](images/video_14_thumbnail.png)](https://www.youtube.com/watch?v=oO5Ogh8-Cg4)

**[14. Simon’s algorithm: the step before Shor](https://www.youtube.com/watch?v=oO5Ogh8-Cg4)** A closed box hides a step of two hundred digits. An ordinary computer that uses the box a billion times a second needs more than thirty trillion years to find it, unless it’s very lucky. A quantum computer needs about two hundred uses.

[![Lecture 15: 20 million steps or 210 gates?](images/video_15_thumbnail.png)](https://www.youtube.com/watch?v=MEt2mYHIDPg)

**[15. A Fourier transform in 210 gates](https://www.youtube.com/watch?v=MEt2mYHIDPg)** An ordinary computer pulls the tones out of a list of a million numbers with about 20 million calculations. With the same list in the amplitudes of 20 qubits, 210 gates do it. So why isn’t it in your phone? Build the circuit gate by gate, then look at the catch.

[![Lecture 16: Inside Shor’s algorithm](images/video_16_thumbnail.png)](https://www.youtube.com/watch?v=75cu9iEt5zk)

**[16. The machine inside Shor’s algorithm](https://www.youtube.com/watch?v=75cu9iEt5zk)** A gate gives a state back with a phase, and this machine reads the phase as a binary number: ten digits in a single run, almost every time. It’s called phase estimation. Build it gate by gate, and see what every new digit costs.

[![Lecture 17: A loop nobody can walk](images/video_17_thumbnail.png)](https://www.youtube.com/watch?v=NZySWpSSAdM)

**[17. The quantum heart of Shor’s algorithm](https://www.youtube.com/watch?v=NZySWpSSAdM)** Start at one, multiply by seven, and keep the remainder after dividing by fifteen: 1, 7, 4, 13, and then 1 again. With numbers of six hundred digits, nobody can walk round the loop. A quantum computer doesn’t walk. It reads a phase.

[![Lecture 18: Which locks will fall?](images/video_18_thumbnail.png)](https://www.youtube.com/watch?v=ZTsxrDRaOTs)

**[18. What can a quantum computer break?](https://www.youtube.com/watch?v=ZTsxrDRaOTs)** Close a small RSA lock, open it, then break one with Shor’s algorithm, step by step. The machine never looks for the factors. It looks for a rhythm, and the factors fall out. Then see which other locks fall, and which don’t, as far as anybody knows.

[![Lecture 19: Grover’s search, two mirrors](images/video_19_thumbnail.png)](https://www.youtube.com/watch?v=-5HXAWeceSY)

**[19. Grover’s algorithm in one picture](https://www.youtube.com/watch?v=-5HXAWeceSY)** Search a lock with a thousand settings, and after 25 rounds the right one comes out almost every time. After 50 rounds, it’s gone again. Why? The search doesn’t try all the settings at once. It turns an arrow, with two mirrors. Find out when to stop.

[![Lecture 20: The speed limit of quantum search](images/video_20_thumbnail.png)](https://www.youtube.com/watch?v=YloqnyB4v3o)

**[20. The speed limit of quantum search](https://www.youtube.com/watch?v=YloqnyB4v3o)** To find one setting out of a million, a quantum search uses its box 804 times. Could a cleverer circuit do it in twenty? No. Nobody can beat Grover’s search, whatever gates they use. Prove it with nothing but arrows, angles and mirrors.

[![Lecture 21: Let the machine be nature](images/video_21_thumbnail.png)](https://www.youtube.com/watch?v=gkUB__HnXqk)

**[21. How a quantum computer simulates nature](https://www.youtube.com/watch?v=gkUB__HnXqk)** Nature does everything at the same time. A machine does one gate after the other. So take small steps: a little of one push, a little of the other, and again. Each step is a little wrong, and still the end comes out right. Find out why.

[![Lecture 22: A qubit isn’t an electron. It’s a box](images/video_22_thumbnail.png)](https://www.youtube.com/watch?v=APWRHHacCZI)

**[22. How to put a molecule on qubits](https://www.youtube.com/watch?v=APWRHHacCZI)** A qubit isn’t an electron. It’s a box: one if an electron sits in it, zero if it’s empty. What’s missing is the minus sign when two electrons change places, and a string of Z gates puts it back. Then read the energy of hydrogen, with real numbers.

[![Lecture 23: An honest score: small molecules yes, large molecules not known](images/video_23_thumbnail.png)](https://www.youtube.com/watch?v=TglumuOV2pY)

**[23. What can a small quantum computer do?](https://www.youtube.com/watch?v=TglumuOV2pY)** A small machine can’t run for long, so it needs shortcuts to the lowest energy of a molecule. Change things slowly, or turn a few dials and go downhill. Work out both for hydrogen, then keep an honest score: what’s proved, and what isn’t.

[![Lecture 24: 3 bad gates make 1 good one](images/video_24_thumbnail.png)](https://www.youtube.com/watch?v=AFGbGtXlVTg)

**[24. How 3 bad gates make 1 good one](https://www.youtube.com/watch?v=AFGbGtXlVTg)** Three gates that each fail in 10% of the runs fail together in only 0.1%, although nobody has measured their error. The trick: put fixed turns of your own in between, and the paths add up to a curve that you choose. It’s behind most quantum algorithms.

[![Lecture 25: Nobody looked? The room keeps a record](images/video_25_thumbnail.png)](https://www.youtube.com/watch?v=Y7Ly9DR7hno)

**[25. Who measures a qubit when nobody looks?](https://www.youtube.com/watch?v=Y7Ly9DR7hno)** Your qubit sits in a room with a little light, and nobody measures it. Still, after a few hundred photons it behaves like an ordinary bit. Who has looked? The room. Each photon carries off a tiny record, and the records add up.

[![Lecture 26: Fix the error, don’t look](images/video_26_thumbnail.png)](https://www.youtube.com/watch?v=KcB54OIVFg8)

**[26. How to fix a quantum error without looking](https://www.youtube.com/watch?v=KcB54OIVFg8)** You can’t copy a qubit, you can’t look at it, and an error can have any angle. So how can anybody repair one? Spread the state over several qubits, and ask them only if they agree. The question itself turns a small error into a full one, or into none.

[![Lecture 27: 5 qubits work, 4 never will](images/video_27_thumbnail.png)](https://www.youtube.com/watch?v=U3yQH2wcQPo)

**[27. Why it takes five qubits to protect one](https://www.youtube.com/watch?v=U3yQH2wcQPo)** Five qubits can protect a single one. Four never will. To see why, stop looking at the state and look at a list of questions instead. An error shows when it clashes with a question on the list, and the message sits in the question that nobody asks.

[![Lecture 28: Which qubits failed? You never need to know](images/video_28_thumbnail.png)](https://www.youtube.com/watch?v=ese-krtxYRg)

**[28. You never need to know which qubits failed](https://www.youtube.com/watch?v=ese-krtxYRg)** Five qubits in a row flip, and only two lights go on. More than 33 million patterns would look the same. The surprise of the surface code: you never need to know which one it was. Any repair that closes a loop is right, and only a chain from edge to edge does harm.

[![Lecture 29: One gate is always missing](images/video_29_thumbnail.png)](https://www.youtube.com/watch?v=ZxlE_VIUrjw)

**[29. Why every quantum code is missing a gate](https://www.youtube.com/watch?v=ZxlE_VIUrjw)** Press T on all seven qubits of a code. Not one part fails, and still the alarm goes off in nearly half of all runs. If a code catches every error on a single qubit, at least one gate can’t be done wire by wire. See why, and how a magic state brings it in.

[![Lecture 30: 900,000 qubits to break this lock](images/video_30_thumbnail.png)](https://www.youtube.com/watch?v=CKGOLNTjElY)

**[30. Why it takes 900,000 qubits to break RSA](https://www.youtube.com/watch?v=CKGOLNTjElY)** How big is the machine that breaks a code? Work it out on one page, from a plan of May 2025: 6.5 billion AND gates, about five days and 897,864 qubits. It’s an estimate on paper. As far as anybody knows, no such machine exists.

## Cheat sheets

One page for each lecture, with the key equations, the main takeaways and numbers worth remembering.

| # | Lecture | Cheat sheet |
| --- | --- | --- |
| 1 | Why not just try every answer? | [PDF](Video_01_Why_Not_Just_Try_Every_Answer_cheat_sheet.pdf) |
| 2 | A qubit is a point on a sphere | [PDF](Video_02_A_Qubit_Is_a_Point_on_a_Sphere_cheat_sheet.pdf) |
| 3 | Every gate is a turn | [PDF](Video_03_Every_Gate_Is_a_Turn_cheat_sheet.pdf) |
| 4 | A question you can’t ask twice | [PDF](Video_04_A_Question_You_Cant_Ask_Twice_cheat_sheet.pdf) |
| 5 | Fifty qubits, eighteen petabytes | [PDF](Video_05_Fifty_Qubits_Eighteen_Petabytes_cheat_sheet.pdf) |
| 6 | The state that won’t split | [PDF](Video_06_The_State_That_Wont_Split_cheat_sheet.pdf) |
| 7 | What half of a pair knows | [PDF](Video_07_What_Half_of_a_Pair_Knows_cheat_sheet.pdf) |
| 8 | The game you can’t win more than 75% of the time | [PDF](Video_08_The_Game_You_Cant_Win_More_Than_75_Percent_cheat_sheet.pdf) |
| 9 | Teleportation, without a copy | [PDF](Video_09_Teleportation_Without_a_Copy_cheat_sheet.pdf) |
| 10 | A computer that can’t forget | [PDF](Video_10_A_Computer_That_Cant_Forget_cheat_sheet.pdf) |
| 11 | A few gates are enough | [PDF](Video_11_A_Few_Gates_Are_Enough_cheat_sheet.pdf) |
| 12 | The kick that comes back | [PDF](Video_12_The_Kick_That_Comes_Back_cheat_sheet.pdf) |
| 13 | Where does the power come from? | [PDF](Video_13_Where_Does_the_Power_Come_From_cheat_sheet.pdf) |
| 14 | One question, every bit | [PDF](Video_14_One_Question_Every_Bit_cheat_sheet.pdf) |
| 15 | A Fourier transform in 210 gates | [PDF](Video_15_A_Fourier_Transform_in_210_Gates_cheat_sheet.pdf) |
| 16 | Reading a phase, digit by digit | [PDF](Video_16_Reading_a_Phase_cheat_sheet.pdf) |
| 17 | The rhythm of 7ˣ | [PDF](Video_17_The_Rhythm_of_7_to_the_x_cheat_sheet.pdf) |
| 18 | Shor’s algorithm: from a rhythm to a factor | [PDF](Video_18_From_a_Rhythm_to_a_Factor_cheat_sheet.pdf) |
| 19 | Search by turning | [PDF](Video_19_Search_by_Turning_cheat_sheet.pdf) |
| 20 | Why not faster than a square root? | [PDF](Video_20_Why_Not_Faster_Than_a_Square_Root_cheat_sheet.pdf) |
| 21 | Let the machine be nature | [PDF](Video_21_Let_the_Machine_Be_Nature_cheat_sheet.pdf) |
| 22 | The energy of a molecule | [PDF](Video_22_The_Energy_of_a_Molecule_cheat_sheet.pdf) |
| 23 | Shortcuts for small machines | [PDF](Video_23_Shortcuts_for_Small_Machines_cheat_sheet.pdf) |
| 24 | One trick behind them all | [PDF](Video_24_One_Trick_Behind_Them_All_cheat_sheet.pdf) |
| 25 | When the room is watching | [PDF](Video_25_When_the_Room_Is_Watching_cheat_sheet.pdf) |
| 26 | Fixing an error without looking | [PDF](Video_26_Fixing_an_Error_Without_Looking_cheat_sheet.pdf) |
| 27 | A code is a list of questions | [PDF](Video_27_A_Code_Is_a_List_of_Questions_cheat_sheet.pdf) |
| 28 | The surface code | [PDF](Video_28_The_Surface_Code_cheat_sheet.pdf) |
| 29 | Computing on protected qubits | [PDF](Video_29_Computing_on_Protected_Qubits_cheat_sheet.pdf) |
| 30 | How big is the machine that breaks a code? | [PDF](Video_30_How_Big_Is_the_Machine_That_Breaks_a_Code_cheat_sheet.pdf) |

## All 30 lectures

| Part | Lectures | The question it answers |
| --- | --- | --- |
| A. One qubit | 1–4 | What does a qubit hold, and what will it tell you? |
| B. Qubits together | 5–9 | What can two qubits do that two coins can’t? |
| C. Building a computation | 10–13 | How do gates become a computer, and where does its power come from? |
| D. Finding a hidden rhythm | 14–18 | How does Shor’s algorithm factor a number? |
| E. Search and simulation | 19–24 | What else is a quantum computer good for, and where does it stop? |
| F. A machine of faulty parts | 25–30 | How can it work when every part can fail? |

### A. One qubit

| # | Lecture | Key idea | Headline equation |
| --- | --- | --- | --- |
| 1 | **Why not just try every answer?** <br> [Video](https://www.youtube.com/watch?v=iBfpKJxo2UQ) · [Cheat sheet (PDF)](Video_01_Why_Not_Just_Try_Every_Answer_cheat_sheet.pdf) | Multiply along each path, add over all paths, and the wrong answers cancel. | Sum over all paths |
| 2 | **A qubit is a point on a sphere** <br> [Video](https://www.youtube.com/watch?v=TrRLEEX9yL8) · [Cheat sheet (PDF)](Video_02_A_Qubit_Is_a_Point_on_a_Sphere_cheat_sheet.pdf) | Two angles describe any state of one qubit, but a reading gives a single bit. | Any state of one qubit |
| 3 | **Every gate is a turn** <br> [Video](https://www.youtube.com/watch?v=YTdPNRLJqi0) · [Cheat sheet (PDF)](Video_03_Every_Gate_Is_a_Turn_cheat_sheet.pdf) | Every gate on one qubit has an axis and an angle, and that’s all. | Any gate on one qubit |
| 4 | **A question you can’t ask twice** <br> [Video](https://www.youtube.com/watch?v=osuTymoGscA) · [Cheat sheet (PDF)](Video_04_A_Question_You_Cant_Ask_Twice_cheat_sheet.pdf) | A question can change the qubit, so a spy leaves errors behind. | Best chance to tell two states apart |

### B. Qubits together

| # | Lecture | Key idea | Headline equation |
| --- | --- | --- | --- |
| 5 | **Fifty qubits, eighteen petabytes** <br> [Video](https://www.youtube.com/watch?v=bVO4m8iSIZM) · [Cheat sheet (PDF)](Video_05_Fifty_Qubits_Eighteen_Petabytes_cheat_sheet.pdf) | Every new qubit doubles the list of amplitudes, and every reading cuts it in half. | The state of n qubits: 2ⁿ amplitudes |
| 6 | **The state that won’t split** <br> [Video](https://www.youtube.com/watch?v=O_3AzKtI8N8) · [Cheat sheet (PDF)](Video_06_The_State_That_Wont_Split_cheat_sheet.pdf) | An entangled pair has one state together, and neither half has one alone. | Test for two qubits with the amplitudes a, b, c, d |
| 7 | **What half of a pair knows** <br> [Video](https://www.youtube.com/watch?v=1_TpTnQU3ts) · [Cheat sheet (PDF)](Video_07_What_Half_of_a_Pair_Knows_cheat_sheet.pdf) | The whole can be known exactly while each half is a coin toss. | What you can know about your half, A |
| 8 | **The game you can’t win more than 75% of the time** <br> [Video](https://www.youtube.com/watch?v=zAjsfEB9eRE) · [Cheat sheet (PDF)](Video_08_The_Game_You_Cant_Win_More_Than_75_Percent_cheat_sheet.pdf) | No plan made in advance wins more than 75%, and an entangled pair does. | Best chance to win with a shared pair |
| 9 | **Teleportation, without a copy** <br> [Video](https://www.youtube.com/watch?v=cH8eEqoqkMk) · [Cheat sheet (PDF)](Video_09_Teleportation_Without_a_Copy_cheat_sheet.pdf) | One shared pair and two ordinary bits move a state. They don’t copy it, and they don’t beat light. | The same state, sorted by Alice’s two bits |

### C. Building a computation

| # | Lecture | Key idea | Headline equation |
| --- | --- | --- | --- |
| 10 | **A computer that can’t forget** <br> [Video](https://www.youtube.com/watch?v=rI4rhy6cDMI) · [Cheat sheet (PDF)](Video_10_A_Computer_That_Cant_Forget_cheat_sheet.pdf) | Keep the input, add the answer, and clean up the scratch work. | Any function as a gate |
| 11 | **A few gates are enough** <br> [Video](https://www.youtube.com/watch?v=QGcKumaBsPA) · [Cheat sheet (PDF)](Video_11_A_Few_Gates_Are_Enough_cheat_sheet.pdf) | H, T and CNOT come as close as you like to every gate. | T gates for one turn about z, up to an error ε |
| 12 | **The kick that comes back** <br> [Video](https://www.youtube.com/watch?v=E3yAMuADJaA) · [Cheat sheet (PDF)](Video_12_The_Kick_That_Comes_Back_cheat_sheet.pdf) | With the right target, a gate kicks its phase back to the control. | Phase kickback |
| 13 | **Where does the power come from?** <br> [Video](https://www.youtube.com/watch?v=Lb7LWc_vvkU) · [Cheat sheet (PDF)](Video_13_Where_Does_the_Power_Come_From_cheat_sheet.pdf) | Without the T gate, a laptop can follow a thousand entangled qubits. | How a gate U carries a question P along |

### D. Finding a hidden rhythm

| # | Lecture | Key idea | Headline equation |
| --- | --- | --- | --- |
| 14 | **One question, every bit** <br> [Video](https://www.youtube.com/watch?v=oO5Ogh8-Cg4) · [Cheat sheet (PDF)](Video_14_One_Question_Every_Bit_cheat_sheet.pdf) | One use of a box can bring back a whole secret word. | A Hadamard gate on every wire |
| 15 | **A Fourier transform in 210 gates** <br> [Video](https://www.youtube.com/watch?v=MEt2mYHIDPg) · [Cheat sheet (PDF)](Video_15_A_Fourier_Transform_in_210_Gates_cheat_sheet.pdf) | Arrows that go all the way round a clock cancel, and only a rhythm survives. | Quantum Fourier transform |
| 16 | **Reading a phase, digit by digit** <br> [Video](https://www.youtube.com/watch?v=75cu9iEt5zk) · [Cheat sheet (PDF)](Video_16_Reading_a_Phase_cheat_sheet.pdf) | The kick writes the phase, and the Fourier transform, run backwards, reads it. | Phase estimation, for a phase with n binary digits |
| 17 | **The rhythm of 7ˣ** <br> [Video](https://www.youtube.com/watch?v=NZySWpSSAdM) · [Cheat sheet (PDF)](Video_17_The_Rhythm_of_7_to_the_x_cheat_sheet.pdf) | A loop with r stops has phases with r at the bottom. | Phases of “multiply by a, keep the remainder” |
| 18 | **Shor’s algorithm: from a rhythm to a factor** <br> [Video](https://www.youtube.com/watch?v=ZTsxrDRaOTs) · [Cheat sheet (PDF)](Video_18_From_a_Rhythm_to_a_Factor_cheat_sheet.pdf) | The machine looks for a rhythm, and the factors fall out. | Two factors of N |

### E. Search and simulation

| # | Lecture | Key idea | Headline equation |
| --- | --- | --- | --- |
| 19 | **Search by turning** <br> [Video](https://www.youtube.com/watch?v=-5HXAWeceSY) · [Cheat sheet (PDF)](Video_19_Search_by_Turning_cheat_sheet.pdf) | Two mirrors make a turn, and the turn finds the answer. | Chance of the right answer after k rounds of Grover’s search |
| 20 | **Why not faster than a square root?** <br> [Video](https://www.youtube.com/watch?v=YloqnyB4v3o) · [Cheat sheet (PDF)](Video_20_Why_Not_Faster_Than_a_Square_Root_cheat_sheet.pdf) | Each use of the box drives two runs apart by a small angle at most. | Best chance after k uses, for every circuit |
| 21 | **Let the machine be nature** <br> [Video](https://www.youtube.com/watch?v=gkUB__HnXqk) · [Cheat sheet (PDF)](Video_21_Let_the_Machine_Be_Nature_cheat_sheet.pdf) | Two pushes at the same time become many small steps, one after the other. | Taking turns in r small steps |
| 22 | **The energy of a molecule** <br> [Video](https://www.youtube.com/watch?v=APWRHHacCZI) · [Cheat sheet (PDF)](Video_22_The_Energy_of_a_Molecule_cheat_sheet.pdf) | A string of Z gates carries the sign that electrons need. | Taking an electron out of box j |
| 23 | **Shortcuts for small machines** <br> [Video](https://www.youtube.com/watch?v=TglumuOV2pY) · [Cheat sheet (PDF)](Video_23_Shortcuts_for_Small_Machines_cheat_sheet.pdf) | Turn the dials until the energy is low. No state gets below the floor. | The average energy is never below the lowest one |
| 24 | **One trick behind them all** <br> [Video](https://www.youtube.com/watch?v=AFGbGtXlVTg) · [Cheat sheet (PDF)](Video_24_One_Trick_Behind_Them_All_cheat_sheet.pdf) | The gate brings x, and your own turns choose the curve. | A row of turns gives a polynomial |

### F. A machine of faulty parts

| # | Lecture | Key idea | Headline equation |
| --- | --- | --- | --- |
| 25 | **When the room is watching** <br> [Video](https://www.youtube.com/watch?v=Y7Ly9DR7hno) · [Cheat sheet (PDF)](Video_25_When_the_Room_Is_Watching_cheat_sheet.pdf) | The room keeps a record of your qubit, and a record ends the cancelling. | What any room can do to a qubit |
| 26 | **Fixing an error without looking** <br> [Video](https://www.youtube.com/watch?v=KcB54OIVFg8) · [Cheat sheet (PDF)](Video_26_Fixing_an_Error_Without_Looking_cheat_sheet.pdf) | Don’t ask the qubits what they are. Ask if they agree. | The two questions for three qubits |
| 27 | **A code is a list of questions** <br> [Video](https://www.youtube.com/watch?v=U3yQH2wcQPo) · [Cheat sheet (PDF)](Video_27_A_Code_Is_a_List_of_Questions_cheat_sheet.pdf) | An error shows when it clashes with a check. | A check P notices an error E |
| 28 | **The surface code** <br> [Video](https://www.youtube.com/watch?v=ese-krtxYRg) · [Cheat sheet (PDF)](Video_28_The_Surface_Code_cheat_sheet.pdf) | You see only the two ends of a chain of errors. Below a certain error rate, that’s enough. | Error rate of a protected qubit |
| 29 | **Computing on protected qubits** <br> [Video](https://www.youtube.com/watch?v=ZxlE_VIUrjw) · [Cheat sheet (PDF)](Video_29_Computing_on_Protected_Qubits_cheat_sheet.pdf) | One gate is always missing, and a magic state supplies it. | The magic state |
| 30 | **How big is the machine that breaks a code?** <br> [Video](https://www.youtube.com/watch?v=CKGOLNTjElY) · [Cheat sheet (PDF)](Video_30_How_Big_Is_the_Machine_That_Breaks_a_Code_cheat_sheet.pdf) | The number you want to factor sets the gates, the time, the code and the size of the machine. | Size of the machine |

## About this repository

`index.html` and this file are written by `tools/build.py` from `tools/lectures.json`. Change the course there, then run `python3 tools/build.py`.
