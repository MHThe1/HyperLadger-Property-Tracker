/*
 * Module dependencies
 */
const express = require('express')
const cors = require('cors')
const query = require('./query');
const createProperty = require('./createProperty')
const updateProperty = require('./updateProperty')
const searchProperty = require('./searchProperty')
const bodyParser = require('body-parser')


const app = express()

// To control CORSS-ORIGIN-RESOURCE-SHARING( CORS )
app.use(cors())
app.options('*', cors()); 

// To parse encoded data
app.use( bodyParser.json() );       // to support JSON-encoded bodies
app.use(bodyParser.urlencoded({     // to support URL-encoded bodies
  extended: true
})); 


// get all properties
app.get('/get-property', function (req, res) {
    query.main( req.query )
    .then(result => {
        const parsedData = JSON.parse( result )
        let propertyList

        // if user search property by ID
        if(  req.query.key ){
            propertyList = [
                {
                    Key: req.query.key,
                    Record: {
                        ...parsedData
                    }
                }
            ]
            res.send( propertyList )
            return
        }

        propertyList = parsedData
        res.send( propertyList )
    })
    .catch(err => {
        console.error({ err })
        res.send('FAILED TO GET DATA!')
    })
})

// create a new property
app.post('/create', function (req, res) {
    createProperty.main( req.body  )
    .then(result => {
        res.send({message: 'Property created successfully'})
    })
    .catch(err => {
        console.error({ err })
        res.send('FAILED TO CREATE PROPERTY!')
    })
})

// update property
app.post('/update', function (req, res) {
    updateProperty.main( req.body  )
    .then(result => {
        res.send({message: 'Property updated successfully'})
    })
    .catch(err => {
        console.error({ err })
        res.send('FAILED TO UPDATE PROPERTY!')
    })
})

// search properties by city
app.get('/search-city', function (req, res) {
    searchProperty.main( req.query )
    .then(result => {
        if (result) {
            const parsedData = JSON.parse( result )
            res.send( parsedData )
        } else {
            res.send([])
        }
    })
    .catch(err => {
        console.error({ err })
        res.send('FAILED TO SEARCH PROPERTIES!')
    })
})

app.listen(3000, () => console.log('Server is running at port 3000'))