/*
 * Copyright IBM Corp. All Rights Reserved.
 *
 * SPDX-License-Identifier: Apache-2.0
 */

'use strict';

const { Contract } = require('fabric-contract-api');

class FabCar extends Contract {

    async initLedger(ctx) {
        console.info('============= START : Initialize Ledger ===========');
        const properties = [
            {
                address: 'Mohakhali 1212',
                city: 'Dhaka',
                property_size: '15000 sq ft',
                owner_name: 'Fazle Hasan Abed',
                property_type: 'University Campus',
            },
            {
                address: 'Merul Badda',
                city: 'Dhaka',
                property_size: '200000 sq ft',
                owner_name: 'Students',
                property_type: 'Parmanent Campus',
            },
        ];

        for (let i = 0; i < properties.length; i++) {
            properties[i].docType = 'property';
            await ctx.stub.putState('PROP' + i, Buffer.from(JSON.stringify(properties[i])));
            console.info('Added <--> ', properties[i]);
        }
        console.info('============= END : Initialize Ledger ===========');
    }

    async queryProperty(ctx, propertyId) {
        const propertyAsBytes = await ctx.stub.getState(propertyId); // get the property from chaincode state
        if (!propertyAsBytes || propertyAsBytes.length === 0) {
            throw new Error(`${propertyId} does not exist`);
        }
        console.log(propertyAsBytes.toString());
        return propertyAsBytes.toString();
    }

    async createProperty(ctx, propertyId, address, city, propertySize, ownerName, propertyType) {
        console.info('============= START : Create Property ===========');

        const property = {
            address,
            city,
            property_size: propertySize,
            owner_name: ownerName,
            property_type: propertyType,
            docType: 'property',
        };

        await ctx.stub.putState(propertyId, Buffer.from(JSON.stringify(property)));
        console.info('============= END : Create Property ===========');
    }

    async queryAllProperties(ctx) {
        const startKey = '';
        const endKey = '';
        const allResults = [];
        for await (const {key, value} of ctx.stub.getStateByRange(startKey, endKey)) {
            const strValue = Buffer.from(value).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
            } catch (err) {
                console.log(err);
                record = strValue;
            }
            allResults.push({ Key: key, Record: record });
        }
        console.info(allResults);
        return JSON.stringify(allResults);
    }

    async updateProperty(ctx, propertyId, address, city, propertySize, ownerName, propertyType) {
        console.info('============= START : updateProperty ===========');

        const propertyAsBytes = await ctx.stub.getState(propertyId); // get the property from chaincode state
        if (!propertyAsBytes || propertyAsBytes.length === 0) {
            throw new Error(`${propertyId} does not exist`);
        }
        const property = JSON.parse(propertyAsBytes.toString());
        
        // Update only the provided fields
        if (address) property.address = address;
        if (city) property.city = city;
        if (propertySize) property.property_size = propertySize;
        if (ownerName) property.owner_name = ownerName;
        if (propertyType) property.property_type = propertyType;

        await ctx.stub.putState(propertyId, Buffer.from(JSON.stringify(property)));
        console.info('============= END : updateProperty ===========');
    }

    async searchPropertiesByCity(ctx, city) {
        console.info('============= START : searchPropertiesByCity ===========');
        
        const startKey = '';
        const endKey = '';
        const allResults = [];
        
        for await (const {key, value} of ctx.stub.getStateByRange(startKey, endKey)) {
            const strValue = Buffer.from(value).toString('utf8');
            let record;
            try {
                record = JSON.parse(strValue);
                // Filter by city (case insensitive)
                if (record.city && record.city.toLowerCase() === city.toLowerCase()) {
                    allResults.push({ Key: key, Record: record });
                }
            } catch (err) {
                console.log(err);
            }
        }
        
        console.info(allResults);
        return JSON.stringify(allResults);
    }

}

module.exports = FabCar;
