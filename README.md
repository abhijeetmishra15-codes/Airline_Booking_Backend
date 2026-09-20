

`src` -> Inside the src folder all the actual source code regarding the project will resides.
this folder will not include any kind of tests. 

Inside the src folder

`config` -> in this folder anythig or everything regarding the configuration or setup of library or module will be done.

`routes` In the routes folder  , we register a route and the corresponding middlewares and controllers to it.

`middleware`  they are just going to intercept the incoming requests where we can write our validators , authenticators etc.

`controllers`  -> They are kind of last middlewares . In controllers we just recieve the incoming requests and data and then pass it to th ebusiness layer and once business layer returns an output we structure the API response in controllers and send the output.

`routes\v1` -> routes versoning 

`repositories` -> this folder contains all the logic using which we will interact with the database by writting queries , all the raw/ORM queries will go here

`services` -> contains the business logic and interact with the repositories folder in order to get data from database

`utils` -> contains utilities like helper methods , error classes etc.


```
npx sequelize init
```
- go inside the folder path and execute the above command 
- by executing the above command you will get migrations and seeders folder along with the config folder


- in order to run the server 
```
npm run dev

```
