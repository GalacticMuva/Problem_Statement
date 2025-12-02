//let input = require('prompt-sync')();

function generateTaskReport() {
    let taskNames = [];
    let taskDurations = [];
    let entryCount = 0;

    console.log("Task Management System: Data Entry ");
    console.log("Enter 'done' for the Task Name to stop logging.\n");

    // 2. User input
    while (true) {
        entryCount++;
        
        // Input Task Name 
        let name = input(`[Entry ${entryCount}] Enter Task Name (or 'done' to stop): `).trim();
        
        //exit condition
        if (name.toLowerCase() === 'done' || name === "") {
            entryCount--;
            break;
        }

        // --- Collect Duration ---
        let duration;
        let isValidDuration = false;

        while (!isValidDuration) {
            let durationInput = input(`[Entry ${entryCount}] Enter Duration (Hours, e.g., 1.5): `);
            
            // Attempt to parse the input as a floating-point number (for decimals like 0.75)
            let parsedDuration = parseFloat(durationInput);

            if (isNaN(parsedDuration) || parsedDuration < 0) {
                console.log("⚠️ Invalid duration. Please enter a valid, non-negative number of hours.");
            } else {
                duration = parsedDuration;
                isValidDuration = true;
            }
        }

        taskNames.push(name);
        taskDurations.push(duration);
        console.log(`✅ Logged: "${name}" for ${duration} hours.`);
    }

    // --- Reporting ---
    
    if (entryCount === 0) {
        console.log("Report ");
        console.log("No tasks were logged.");
        return;
    } 

    // Create a combined report for better visualization in console.table()
    const finalReport = taskNames.map((name, index) => {
        return {
            "Task Name": name,
            "Duration (Hours)": taskDurations[index].toFixed(2)
        };
    });

    console.log("Management Report");
    console.log(`Total Tasks Logged: ${entryCount}`);
    
    // Print combined report
    console.table(finalReport);
    console.log("Task Names:");
    console.table(taskNames);
    console.log("Task Durations:");
    console.table(taskDurations);
}

generateTaskReport();
