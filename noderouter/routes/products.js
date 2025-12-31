const express=require('express');
const router= express.Router();

const data =require("../data");

const products =data.products;


// middleware לבדיקה תקינות id  

router.use('/:id' ,(req,res ,next) => { 

  

  const id = Number(req.params.id);

  const product = products.find((item) => item.id === id);
  if (!product)
    return res.status(404).send("id not in the products");

req.product=product
  next();

})

// middleware בודק תקינות קלט ל בקשה put

router.use('/:id' ,(req,res,next) => {

if(req.method==="PUT") {


const name =req.body.name;
const price =Number(req.body.price);
const stock =Number(req.body.stock);


    if (!name || Number.isNaN(price) || Number.isNaN(stock) || price <= 0 || stock < 0)
      return res.status(400).send("eror");
  }
  next();



}

)



// middleware שבודק תקינות להוספת מוצר
router.use('/',(req,res,next) => {

  if(req.method == "POST"){

const id= Number(req.body.id) ;
const name =req.body.name;
const price =Number(req.body.price);
const stock =Number(req.body.stock);

const dd=products.find((item) => item.id===id);
if(dd)
  return res.status(400).send("erorr");

if(!name || Number.isNaN(price) || Number.isNaN(stock) || price<=0  || stock <0)
  return res.status(400).send("eror");
  }
next();

})




// בקשת get שמחזירה למשתמש את ה products  ואם אין products מחזירה הודעה מתאימה

router.get('/' ,(req,res) => {

if(products.length ===0)
return  res.send("no products");

res.json(products);



})

// בקשה get שמחזירה למשתמש את ה מידע של ה id המבוקש

router.get('/:id' , (req,res) => {

const id=Number(req.params.id);



res.json(req.product)

})

router.post('/' ,(req,res) =>{

  const product={
    id:Number(req.body.id) , 
    name:req.body.name , 
    price:Number(req.body.price) ,
    stock:Number(req.body.stock)
  }
  products.push(product);
  res.send("add product");


})
// בקשת put לשנות את מוצר לפי מזהה



  router.put('/:id', (req, res) => {
    req.product.name = req.body.name;
    req.product.price = Number(req.body.price);
    req.product.stock = Number(req.body.stock);

    res.send('change product');
  });




// בקשת delet למחיקת מוצר לפי מזהה

router.delete('/:id', (req, res) => {
  const index = products.indexOf(req.product);

  products.splice(index, 1);

  res.send("delete product");
});
module.exports=router;



