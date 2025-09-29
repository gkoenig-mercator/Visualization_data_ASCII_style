const historyDiv = document.getElementById('history');
const commandInput = document.getElementById('commandInput');

// Temperature plot 1880-2024

const tempPlot = `
  +1.4 °C |                                                          *
  +1.2 °C |                                                       *
  +1.0 °C |                                                    *
  +0.8 °C |                                                 *
  +0.6 °C |                                             *
  +0.4 °C |                                        *
  +0.2 °C |                             * * *
   0.0 °C |* *         *   *      *           *
  -0.2 °C |   *     *       *
  -0.4 °C |                       *
  -0.6 °C |
            ------------------------------------------------------->
           1880     1920     1960     2000     2024
`;

// ASCII CO2 plot (1959–2024 annual mean)
const co2Plot = `
 424.6 |                                                                 -*
 418.9 |                                                              --*
 413.2 |                                                            -*
 407.5 |                                                          -*
 401.7 |                                                       --*
 396.0 |                                                     -*
 390.3 |                                                  --*
 384.6 |                                               --*
 378.9 |                                            --*
 373.2 |                                         --*
 367.4 |                                      --*
 361.7 |                                  ---*
 356.0 |                              ---*
 350.3 |                          ---*
 344.6 |                       --*
 338.8 |                   ---*
 333.1 |              ----*
 327.4 |         ----*
 321.7 |  ------*
 316.0 | *
         ------------------------------------------------------------------
1959                           1991                           2024
`;

const responses = {
  help: "Available commands:\n  - plot co2\n - plot temperature \n - help",
  "plot co2": co2Plot,
  "plot temperature": tempPlot
};

function printLine(text, type = "output") {
  const line = document.createElement('pre'); // <pre> preserves ASCII formatting
  line.classList.add(type);
  line.textContent = text;
  historyDiv.appendChild(line);
  historyDiv.scrollTop = historyDiv.scrollHeight; // auto scroll
}

commandInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    const cmd = commandInput.value.trim().toLowerCase();

    // Print user input
    printLine("> " + cmd, "prompt");

    // Print system response
    if (responses[cmd]) {
      printLine(responses[cmd]);
    } else {
      printLine("Unknown command. Type 'help' for options.");
    }

    // Clear input
    commandInput.value = '';
  }
});

// Starting messages
printLine(`
           _____  _____ _____ _____
    /\\    / ____|/ ____|_   _|_   _|
   /  \\  | (___ | |      | |   | |  _ __   __ _
  / /\\ \\  \\___ \\| |      | |   | | | '_ \\ / _\` |
 / ____ \\ ____) | |____ _| |_ _| |_| | | | (_| |
/_/    \\_\\\_____/ \\_____|_____|_____|_| |_|\\__, |
                                           __/ |
                                          |___/


`);


printLine(`
 ______                    ______    _                _
|  ____|                  |  ____|  (_)              | |
| |__ ___  _ __    __ _   | |__ _ __ _  ___ _ __   __| |
|  __/ _ \\| '__|  /  _ |  |  __| '__| |/ _ \\ '_ \\ / _|
| | | (_) | |     | (_||  | |  | |  | |  __/ | | | (_| |
|_|  \\___/|_|     \\__,_|  |_|  |_|  |_|\\___|_| |_|\\__,_|

 `);



printLine("Type 'help' to see the list of plots and their context :).");
