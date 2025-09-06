import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "routine",
  password: "Post1234",
  port: 5432,
});
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let items = [];
const dailyItems= await db.query("select * from daily_work");
  dailyItems.rows.forEach((item) => {
    items.push(item);
  });


app.get("/", async (req, res) => {
  let items = [];
const dailyItems= await db.query("select * from daily_work");
  dailyItems.rows.forEach((item) => {
    items.push(item);
  });
  console.log(items);
  res.render("index.ejs", {
    listTitle: "Today",
    listItems: items,
  });
});

app.post("/add", async (req, res) => {
  const item = req.body.newItem;
  try{
    const newItem=await db.query("insert into daily_work (title) values ($1) returning *", 
    [item]
  );
  items.push(newItem);
  res.redirect("/");  
  }
  catch(err){
    console.log(err);
  }
});

app.post("/edit", async (req, res) => {
  const updatedTitle=req.body.updatedItemTitle;
  const updatedId= req.body.updatedItemId;
  try{
    await db.query("update daily_work set title=($1) where id=($2)",
    [updatedTitle, updatedId]
  );
  res.redirect("/");  
  }
  catch(err){
    console.log(err);
  }
});

app.post("/delete", async (req, res) => {
  const deleteId=req.body.deleteItemId;
  try{
    await db.query("delete from daily_work where id=($1)",
    [deleteId]
  );
  res.redirect("/");  
  }
  catch(err){
    console.log(err);
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
