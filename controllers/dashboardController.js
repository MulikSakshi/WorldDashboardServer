const connection = require('../config/db');

//1. to get the total world population
async function getTotalPopulation(req, res) {
  try {
    const q1 = "SELECT SUM(Population) AS tPopulation FROM country"

    connection.execute(q1, (err, result) => {
      if (err) {
        console.log("SQL ERROR:", err);
        return res.status(400).send({msg: "Query Failed",error: err.message
        });
      }

      const tPopulation = result[0].tPopulation

      res.status(200).send({tPopulation,success: true})
    });

  } catch (error) {
    console.log("SERVER ERROR:", error)
    res.status(500).send({ msg: "Server Error" })
  }
}

// //2. to get top 10 most populated country
function gettopMostPopulatedCountry(req,res){
    try {
        const q2 = "select Name,Population from country order by Population desc limit 10"

        connection.execute(q2, (err, result) => {
          if (err) {
            console.log("SQL ERROR:", err);
            return res.status(400).send({msg: "Query Failed",error: err.message
            })
          }
    
          res.status(200).send({tenMostCountry: result,success: true})
        })
    
      } catch (error) {
        console.log("SERVER ERROR:", error)
        res.status(500).send({ msg: "Server Error" })
      }
        
}

// //3. to get top 10 least populated country
function gettopLeastPopulatedCountry(req,res){
  try {
    const q3 = "select Name,Population from country order by Population asc limit 10"

    connection.execute(q3, (err, result) => {
      if (err) {
        console.log("SQL ERROR:", err);
        return res.status(400).send({msg: "Query Failed",error: err.message
        })
      }
      console.log(result)
      res.status(200).send({tenLeastCountry: result,success: true})
    })

  } catch (error) {
    console.log("SERVER ERROR:", error)
    res.status(500).send({ msg: "Server Error" })
  }
    
}

//4. to get total number of countries 
async function getTotalNumberCountry(req,res){
  try {
      const q4 = "select count(*) as cCount from country"
      
      await connection.execute(q4, (err,result)=>{
          if(err){
              res.status(400).send({msg:"Databse error"})
          }else{
              console.log(result[0])
              res.status(200).send({success:true,countryCount:result[0].cCount})
          }
      })

  } catch (error) {
      res.status(500).send({msg:"Server error"})
  }
}
// // 5. Average population of all countries
async function getAveragePopulation (req,res){
    try {
        q5 = "select avg(Population) as AveragePopulation from country"

        await connection.execute(q5,(err,result)=>  {
          if(err){
            res.status(400).send({msg:"Database Error"})
          }else{
            const avgCountry = result[0].AveragePopulation
            res.status(200).send({avgCountry,success: true})
          }
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// // 6. Total population by continent
function getPopulationByContinent(req,res){
  try {
    q4 = "select continent , sum(population) as population from country group by continent;"
    connection.execute(q4,(err,result)=>{
        if(err){
            res.status(400).send({msg:"Database error..."})
        }else{
            res.status(200).send({result:result,success: true})
        }
    })
    
} catch (error) {
    res.status(500).send({msg:"Server error"})
}
}

// // 7. Countries with population greater than specified value
function getCountriesPopulationGreater(req,res){
  try {
    const x = req.body.popCount
    q5 =`SELECT Name, Population FROM country WHERE Population > ${x} ORDER BY Population DESC;`
    
    connection.execute(q5, (err,result)=>{
        if(err){
            res.status(400).send({msg:"Database error..."})
        }else{
            res.status(200).send({result:result,success: true})
        }
    })
} catch (error) {
    res.status(500).send({msg:"Server error"})
    
}
}; 

// // 8. Countries with population less than specified value
async function getCountriesPopulationLess(req,res){
  try {
    const x = req.body.popCount
    const q8 = `select Name, Population from country where Population > ${x}  order by Population asc`

    connection.execute(q8,[x],(err, result) => {
      if (err) {
        console.log("SQL ERROR:", err);
        res.status(400).send({msg: "Query Failed",error: err.message});
      }

      res.status(200).send({result:result,success: true})
    })

  } catch (error) {
    console.log("SERVER ERROR:", error)
    res.status(500).send({ msg: "Server Error" })
  }
}

// // 9. Population of a specific country
async function getCountryPopulation(req,res){
    try {
      const countryName = req.body.countryName;
      console.log("BODY:", req.body);
        const q9 = `select name, population from country where name = ? `;
        connection.execute(q9, [countryName],(err,result) =>{
       

          if(err){
            res.status(400).send({msg: "Query Failed",error: err.message})
          }
          else{
            res.status(200).send({data:result,success:true})
          }
        })
        
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// // 10. Official languages spoken in a country
async function getCountryLanguages(req,res){
  try {
    const countryName = req.params.countryName;

    const q10 = `select cl.language from countrylanguage cl join country c on cl.countrycode = c.code 
    where c.name = ? and cl.isofficial = 't'`

    connection.execute(q10,[countryName],(err,result) => {
    if(err){
      res.status(400).send({msg: "Query Failed",error: err.message})
    }else{
      
      res.status(200).send({data:result,success:true})
    }
 })
        
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 11. Total number of languages spoken worldwide
async function getTotalLanguages(req,res){
    try {
        const q11 = "select count(distinct language) as totallanguages from countrylanguage"

        connection.execute(q11,(err,result) =>{
          if(err){
            res.status(400).send({msg:"Query Failed",error:err.message})
          }
            const totallanguages = result[0].totallanguages
            res.status(200).send({totallanguages:totallanguages,success:true})
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// // 12. Top 10 most spoken languages worldwide
async function getTopLanguages(req,res){
    try {
      const q12 = `select language, count(*) as countrycount from countrylanguage group by language
                  order by countrycount desc
                  limit 10;`

      connection.execute(q12,(err,result) => {
        if(err){
          res.status(400).send({msg:"Query Failes",error: err.message})
        }
        res.status(200).send({data: result,success: true})
      })
        
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// // 13. Countries with GDP per capita
async function getGDPPerCapita(req,res){
    try {
      const q13 = `select name,gnp / population as gdppercapita from country where population > 0
                    order by gdppercapita desc;`
      
   connection.execute(q13,(err,result) => {
    if(err){
      res.status(400).send({msg:"Query Failed",error: err.message})
    }
    res.status(200).send({success: true,data: result})
   })
        
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// // 14. Average life expectancy of all countries
async function getAverageLifeExpectancy(req,res){
    try {
        const q14 = `select avg(lifeexpectancy) as averagelifeexpectancy from country;`

        await connection.execute(q14,(err,result) => {
            if(err){
              res.status(400).send({msg:"Query Failed",error: err.message})
            }

            const averagelifeexpectancy = result[0].averagelifeexpectancy

            res.status(200).send({averagelifeexpectancy,success: true})
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// // 15. Countries with highest life expectancy
async function getHighestLifeExpectancy(req,res){
  try {
    const q15 = `select name, lifeexpectancy from country order by lifeexpectancy desc limit 10`

    await connection.execute(q15,(err,result) => {
        if(err){
          res.status(400).send({msg:"Query Failed",error: err.message})
        }
        res.status(200).send({data:result,success: true})
    })
} catch (error) {
    res.status(500).send({ msg: "Server Error" })
}
}

// // 16. Lowest life expectancy countries
async function getLowestLifeExpectancy(req,res){
  try {
    const q16 = `select name, lifeexpectancy from country order by lifeexpectancy asc limit 10`

    await connection.execute(q16,(err,result) => {
        if(err){
          res.status(400).send({msg:"Query Failed",error: err.message})
        }
        res.status(200).send({data:result,success: true})
    })
} catch (error) {
    res.status(500).send({ msg: "Server Error" })
}
}

// // 17. Information of a specific city
async function getCityInfo(req,res){
  try {
    const q17 = `select * from city where Name = ?`
    
    const cityName = req.params.cityName;


    await connection.execute(q17,[cityName],(err,result) => {
        if(err){
          res.status(400).send({msg:"Query Failed",error: err.message})
        }
        res.status(200).send({data:result,success: true})
    })
} catch (error) {
    res.status(500).send({ msg: "Server Error" })
}
}

// // 17. Largest cities by population
async function getLargestCities(req,res){
  try {
    const q17 = `select * from city where Name = ?`
    
    const cityName = req.params.cityName;


    await connection.execute(q17,[cityName],(err,result) => {
        if(err){
          res.status(400).send({msg:"Query Failed",error: err.message})
        }
        res.status(200).send({data:result,success: true})
    })
} catch (error) {
    res.status(500).send({ msg: "Server Error" })
}
}

// // 18. Largest cities by population
function getLargestCities(req, res) {
  const q18 = `
    select Name, Population 
    from city 
    order by Population DESC 
    limit 10
  `

  connection.execute(q18, (err, result) => {
    if (err) {
       res.status(400).send({msg: "Query Failed",error: err.message})
    }

    res.status(200).send({success: true,data: result})
  })
}


// // 19. Total number of cities
async function getTotalCities(req,res){
    try {
        const q19 = `SELECT COUNT(*) AS TotalCities FROM city;`

        connection.execute(q19,(err,result) => {
          if(err){
            res.status(400).send({msg:"Query Failed",error: err.message})
          }
          const totalCities = result[0].TotalCities
          res.status(200).send({totalCities,success: true})
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
} 

 module.exports = {
    getTotalPopulation,
    gettopMostPopulatedCountry,
    gettopLeastPopulatedCountry,
    getTotalNumberCountry,
    getAveragePopulation,
    getPopulationByContinent,
    getCountriesPopulationGreater,
    getCountriesPopulationLess,
    getCountryPopulation,
    getCountryLanguages,
    getTotalLanguages,
    getTopLanguages,
    getGDPPerCapita,
    getAverageLifeExpectancy,
    getHighestLifeExpectancy,
    getLowestLifeExpectancy,
    getCityInfo,
    getLargestCities,
    getTotalCities
  }