import express from 'express'
import fs from 'node:fs'
import * as cp from 'node:child_process'
import mysql from 'mysql'

// Deliberately vulnerable. Each flaw is marked with "@sast CWE"; "@safe" marks code that must not be reported.
const app = express()
const db = mysql.createConnection({ host: 'localhost' })

app.get('/calc', (req, res) => {
  res.json(eval(req.query.expr)) // @sast CWE-95 Eval injection
})

app.get('/ping', (req, res) => {
  cp.exec(`ping -c 1 ${req.query.host}`, (e, out) => res.end(out)) // @sast CWE-78 OS command injection
})

app.get('/user', (req, res) => {
  db.query("SELECT * FROM users WHERE id = " + req.query.id, (e, rows) => res.json(rows)) // @sast CWE-89 SQL injection
})

app.get('/hello', (req, res) => {
  res.send(`<h1>Hello ${req.query.name}</h1>`) // @sast CWE-79 Reflected XSS
})

app.get('/file', (req, res) => {
  fs.readFile('/srv/files/' + req.query.file, (e, data) => res.end(data)) // @sast CWE-22 Path traversal
})

app.get('/go', (req, res) => {
  res.redirect(String(req.query.next)) // @sast CWE-601 Open redirect
})

app.get('/safe', (req, res) => {
  db.query('SELECT * FROM users WHERE id = ?', [req.query.id], (e, rows) => res.json(rows)) // @safe CWE-89 Parameterized query
})

const resetToken = () => Math.random().toString(36).slice(2) // @sast CWE-330 Predictable random token

app.listen(3000, () => console.log(resetToken()))
