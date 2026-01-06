const express = require("express");

app = express();

const fs = require("fs");
const path = require("path");
app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {

  fs.readdir("./files", (err, files) => {
    
    if (err) {
      return res.render("index", { files: [] });
    }

    res.render("index", { files: files || [] });
  });
});

app.post("/delete", (req, res) => {
  let filename = req.body.filename;
  fs.unlink(`./files/${filename}`, (err) => {
    err
      ? console.log("error occured !")
      : console.log("file deleted successfully");
    res.redirect("/");
  });
});

app.post("/create", (req, res) => {
  let title = req.body.title.split("").join("");
  let descr = req.body.description;

  //  if(!title || ! description ){
  //   return res.redirect('/');
  //    }
  fs.writeFile(`./files/${title}.txt`, descr, (err) => {
    if (err) {
      console.log("Error in creating file");
    } else {
      console.log("File created successfully");
    }
    res.redirect("/");
  });

  // console.log(req.body);
});

app.get("/file/:filename", (req, res) => {
  
  fs.readFile(`./files/${req.params.filename}`, "utf-8", (err, filedata) => {
    if (err) {
      console.log("error Occured!");
    } else {
      res.render("show", { filedata: filedata, filename: req.params.filename });
    }
    console.log(filedata);
  });
});

app.get('/edit/:filename',(req,res)=>{
  
  const filename = req.params.filename
  // console.log(filename);
  // res.send('onpen terminal!')
  const filepath = path.join(__dirname,'files',filename)

  fs.readFile(filepath,'utf-8',(err,data)=>{
    console.log(data);
    if(err){
      console.log("error Occured !");
    }
    else{
      res.render('edit',{filename,filedata:data})
    }

  })
})
app.post('/edit/:filename', (req, res) => {
  const filename = req.params.filename;
  const updatedData = req.body.details;

  if (!updatedData || filename.includes('..') || filename.includes('/')) {
    return res.redirect('/');
  }

  const filePath = path.join(__dirname, 'files', filename);

  fs.writeFile(filePath, updatedData, (err) => {
    if (err) {
      console.log("Error updating file:", err);
    }
    res.redirect('/');
  });
});


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
