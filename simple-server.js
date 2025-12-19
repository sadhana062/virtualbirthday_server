const http = require('http');
const url = require('url');

const users = [
  { id: 1, name: 'Admin User', email: 'admin@birthday.com', password: 'admin123', role: 'admin' },
  { id: 2, name: 'Demo User', email: 'demo@birthday.com', password: 'user123', role: 'user' }
];

let celebrations = [];
let contacts = [];

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  
  res.setHeader('Content-Type', 'application/json');

  if (path === '/') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'Virtual Birthday Server is running!' }));
    return;
  }

  if (path === '/api/auth/login' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const { email, password } = JSON.parse(body);
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        res.writeHead(200);
        res.end(JSON.stringify({ 
          token: 'mock-token', 
          user: { id: user.id, name: user.name, email: user.email, role: user.role } 
        }));
      } else {
        res.writeHead(401);
        res.end(JSON.stringify({ error: 'Invalid credentials' }));
      }
    });
    return;
  }

  if (path === '/api/auth/register' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const { name, email, password } = JSON.parse(body);
      users.push({ id: users.length + 1, name, email, password, role: 'user' });
      res.writeHead(201);
      res.end(JSON.stringify({ message: 'User registered successfully' }));
    });
    return;
  }

  if (path === '/api/celebrations' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const data = JSON.parse(body);
      const celebration = { _id: celebrations.length + 1, ...data };
      celebrations.push(celebration);
      res.writeHead(201);
      res.end(JSON.stringify(celebration));
    });
    return;
  }

  if (path === '/api/celebrations' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(celebrations));
    return;
  }

  if (path.startsWith('/api/celebrations/') && req.method === 'DELETE') {
    const id = path.split('/')[3];
    celebrations = celebrations.filter(c => c._id != id);
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'Celebration deleted' }));
    return;
  }

  if (path === '/api/stats' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      totalCelebrations: celebrations.length,
      activeCelebrations: celebrations.filter(c => c.status === 'Active').length,
      totalUsers: users.length,
      totalContacts: contacts.length
    }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(5000, () => {
  console.log('🎉 Virtual Birthday Server running on port 5000');
  console.log('🌐 Visit: http://localhost:5000');
});

server.on('error', (err) => {
  console.error('Server error:', err);
});