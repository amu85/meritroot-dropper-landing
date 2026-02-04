const dns = require('dns');
dns.resolveSrv('_mongodb._tcp.enquiry.7dovr12.mongodb.net', (err, addresses) => {
    if (err) {
        console.error(err);
    } else {
        console.log(JSON.stringify(addresses, null, 2));
    }
});
