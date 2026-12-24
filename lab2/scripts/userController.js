const pool = require('./db');

async function getSHA256Hash(str) {
  const buf = new TextEncoder().encode(str);
  const digest = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(digest))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

exports.getUsers = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM web_app.users');
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserByEmail = async (req, res) => {
  const { email } = req.params;
  try {
    const result = await pool.query('SELECT * FROM web_app.users WHERE email = $1', [email]);
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserByEmailNHash = async (req, res) => {
  const { email, hash } = req.params;
  try {
    let qry = `SELECT * FROM web_app.users WHERE email = '${email}' and password_hash = '${hash}'`;
    let result = await pool.query(qry);
    console.log(result.length);
    //console.log(result.rows);
    //qry = `select * from web_app.login_sessions_active where uid = ${user}`;
    //console.log(qry);
    //result = await pool.query('q2', qry);
    //console.log(result.rows);
    res.status(200).json(result.rows);

    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserByName = async (req, res) => {
  const { name } = req.params;
  try {
    const result = await pool.query('SELECT * FROM web_app.users WHERE nickname = $1', [name]);
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createUser = async (req, res) => {
  const { email, name, pass, gender, role } = req.body;
  console.log(req.body);
  try {
    const result = await pool.query(
      `INSERT INTO web_app.users (email, nickname, password_hash, gender, role) VALUES ('${email}', '${name}', '${pass}', '${gender}', '${role}')`);
    console.log('setting headers');
    res.set( {
      "Access-Control-Expose-Headers": "Access-Control-Allow-Origin",
      "Access-Control-Allow-Origin": "http://127.0.0.1:5500"
    })
    .status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createSession = async (req, res) => {
  const { email, name, pass, gender, role } = req.body;
  console.log(req.body);
  try {
    const result = await pool.query(
      `INSERT INTO web_app.login_sessions_active (uid, logged_on, expires_at, session_token) VALUES ('${email}', '${name}', '${pass}', '${gender}', '${role}')`);
    console.log('setting headers');
    res.set( {
      "Access-Control-Expose-Headers": "Access-Control-Allow-Origin",
      "Access-Control-Allow-Origin": "http://127.0.0.1:5500"
    })
    .status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  try {
    const result = await pool.query('UPDATE web_app.users SET name = $1, email = $2 WHERE id = $3 RETURNING *', [name, email, id]);
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM web_app.users WHERE id = $1', [id]);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};