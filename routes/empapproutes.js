const express = require('express');
const router = express.Router();
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

const employeeModel = require('../model/employeedata'); // Replacing array with DB

function approutes(nav) {

    // GET all employees
    router.get('/', async (req, res) => {
        try {
            const empdata = await employeeModel.find(); // DB instead of array
            res.send(empdata);
        } catch (error) {
            res.send('No data found');
        }
    });

    // GET Home Page (render)
    router.get('/home', async (req, res) => {
        try {
            const empdata = await employeeModel.find(); // DB instead of array
            res.render('home', {
                empdata,
                title: 'Home Page',
                nav
            });
        } catch (error) {
            res.send('No data found');
        }
    });

    // GET Add Employee Form
    router.get('/form', (req, res) => {
        res.render('addempform', {
            nav
        });
    });

    // POST Add Employee
    router.post('/add', async (req, res) => {
        try {
            const data = new employeeModel(req.body); // DB save
            await data.save();
            res.redirect('/api/home'); // Redirect to home after adding
        } catch (error) {
            res.send('Post unsuccessful');
        }
    });

    // POST Delete Employee
    router.post('/delete/:id', async (req, res) => {
        try {
            await employeeModel.findByIdAndDelete(req.params.id); // DB delete
            res.redirect('/api/home');
        } catch (error) {
            res.send('Delete unsuccessful');
        }
    });

    // GET Update Employee Form
    router.get('/updateform/:id', async (req, res) => {
        try {
            const employee = await employeeModel.findById(req.params.id); // DB find by id
            res.render('updateemp', {
                nav,
                employee
            });
        } catch (error) {
            res.send('Employee not found');
        }
    });

    // POST Edit Employee
    router.post('/edit/:id', async (req, res) => {
        try {
            await employeeModel.findByIdAndUpdate(req.params.id, req.body); // DB update
            res.redirect('/api/home');
        } catch (error) {
            res.send('Update unsuccessful');
        }
    });

    return router;
}

module.exports = approutes;
