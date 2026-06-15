const express = require('express')
const dashboardController = require('../controllers/dashboardController')

const router = express.Router()   //instance 

//1. to get the total world population
router.get('/getTotalPopulation', dashboardController.getTotalPopulation)
//http://localhost:5004/dashboard/getTotalPopulation

// //2. to get top 10 most populated country
router.get('/gettopMostPopulatedCountry', dashboardController.gettopMostPopulatedCountry)
//http://localhost:5004/dashboard/gettopMostPopulatedCountry

// //3. to get top 10 least populated country
router.get('/gettopLeastPopulatedCountry', dashboardController.gettopLeastPopulatedCountry)
//http://localhost:5004/dashboard/gettopLeastPopulatedCountry

// //4. to get total number of countrries
router.get('/getTotalNumberCountry', dashboardController.getTotalNumberCountry)
//http://localhost:5004/dashboard/gettopLeastPopulatedCountry

// // 5. Average population of all countries
router.get('/getAveragePopulation', dashboardController.getAveragePopulation)
//http://localhost:5004/dashboard/getAveragePopulation

// // 6. Total population by continent
router.get('/getPopulationByContinent', dashboardController.getPopulationByContinent)
//http://localhost:5004/dashboard/getPopulationByContinent

// // 7. Countries with population greater than specified value
router.post('/getCountriesPopulationGreater', dashboardController.getCountriesPopulationGreater)
//http://localhost:5004/dashboard/getCountriesPopulationGreater

// // 8. Countries with population less than specified value
router.post('/getCountriesPopulationLess', dashboardController.getCountriesPopulationLess)
//http://localhost:5004/dashboard/getCountriesPopulationLess/:300000


// // 9. Population of a specific country
router.post('/getCountryPopulation', dashboardController.getCountryPopulation)
//http://localhost:5004/dashboard/getCountryPopulation/india

// // 10. Official languages spoken in a country
router.get('/getCountryLanguages/:countryName', dashboardController.getCountryLanguages);
//http://localhost:5004/dashboard/getCountryLanguages/India

// // 11. Total number of languages spoken worldwide
router.get('/getTotalLanguages', dashboardController.getTotalLanguages)
//http://localhost:5004/dashboard/getTotalLanguages

// // 12. Top 10 most spoken languages worldwide
router.get('/getTopLanguages', dashboardController.getTopLanguages)
//http://localhost:5004/dashboard/getTopLanguages

// // 13. Countries with GDP per capita
router.get('/getGDPPerCapita', dashboardController.getGDPPerCapita)
//http://localhost:5004/dashboard/getGDPPerCapita

// // 14. Average life expectancy of all countries
router.get('/getAverageLifeExpectancy', dashboardController.getAverageLifeExpectancy)
//http://localhost:5004/dashboard/getAverageLifeExpectancy

// // 15. Countries with highest life expectancy
router.get('/getHighestLifeExpectancy', dashboardController.getHighestLifeExpectancy)
//http://localhost:5004/dashboard/getHighestLifeExpectancy

// // 16. Lowest life expectancy countries
router.get('/getLowestLifeExpectancy', dashboardController.getLowestLifeExpectancy)
//http://localhost:5004/dashboard/getLowestLifeExpectancy

// // 17. Information of a specific city
router.get('/getCityInfo/:cityName', dashboardController.getCityInfo)
//http://localhost:5004/dashboard/getCityInfo/Dubai

// // 18. Largest cities by population
router.get('/getLargestCities', dashboardController.getLargestCities)
http://localhost:5004/dashboard/getLargestCities

// // 19. Total number of cities
router.get('/getTotalCities', dashboardController.getTotalCities)
//http://localhost:5004/dashboard/getTotalCities

module.exports = router