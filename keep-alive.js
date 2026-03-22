const lastArgIsNumber = !isNaN(parseInt(process.argv[process.argv.length - 1]));

const urls = lastArgIsNumber ? process.argv.slice(2, -1) : process.argv.slice(2);

const interval = lastArgIsNumber ? parseInt(process.argv[process.argv.length - 1]) * 60 * 1000 : 5 * 60 * 1000;

async function keepAlive() {
    console.log("Pinging URLs to keep them alive...");
    await Promise.all(
        urls.map(async (url) => {
            console.log(`Pinging ${url}...`);
            const startDate = new Date();
            try {
                const response = await fetch(url);
                const endDate = new Date();
                const duration = (endDate - startDate) / 1000;

                if (response.ok) {
                    console.log(`Successfully pinged ${url} in ${duration.toFixed(2)} seconds`);
                } else {
                    console.error(`Failed to ping ${url}: ${response.statusText || response.status}`);
                }
            } catch (error) {
                console.error(`Error pinging ${url}: ${error.message}`);
            }
        })
    );
}

keepAlive();

setInterval(keepAlive, interval);
