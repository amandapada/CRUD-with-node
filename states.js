const http = require("http");

http.createServer(function (req, res) { 
    const states = {
        "abuja" : {name: "Abuja", motto: "Centre of Unity"}, "lagos" : {name: "Lagos", motto: "Centre of Excellence"}, "kano" : {name: "Kano", motto: "Centre of Commerce"}, "rivers" : {name: "Rivers", motto: "Treasure Base of the Nation"}, "oyo" : {name: "Oyo", motto: "Pace Setter" }, "anambra" : {name: "Anambra", motto: "Light of the Nation"}, "kaduna" : {name: "Kaduna", motto: "Centre of Learning"}
    };

    const method = req.method;
    if (req.url == '/all' && method === 'GET') {
        return res.end(JSON.stringify(states))
    }

    if(method === "GET") {
        for (let state in states) {
            if(req.url === `/${state}`) {
                return res.end('Hello from ' + states[state].name + '. Our motto is: ' + states[state].motto);
            }
        }
        return res.end("Your state is not represented");
    } 

    if (req.url == '/new' && method === "POST") {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const new_state = JSON.parse(body);
            const key = new_state.key
            const name = new_state.name
            const motto = new_state.motto

            states[key] = {name: name, motto: motto};

            return res.end(`State ${name} added successfully`);
        });
    }

    if (req.url == '/edit' && method === "PUT") {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const new_state = JSON.parse(body);
            const key = new_state.key
            const name = new_state.name
            const motto = new_state.motto

            if (states[key]) {
                states[key] = {name: name, motto: motto};
                return res.end(`State ${name} updated successfully`);
            } else{
                return res.end("State not found")
            }
        });
    }

    if (req.url.startsWith("/remove/") && method == "DELETE"){
        const key = req.url.split("/")[2];

        if (states[key]) {
        delete states[key];
        return res.end(`State '${key}' removed successfully`);
        } else {
        return res.end("State not found");
        }
    }


}).listen(8000);

