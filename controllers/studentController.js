import Student from "../models/Student.js";

export function getStudentProfile(req, res) {
   Student.find().then(
      (students) => {
         res.json(students);
      }
   ).catch(
      (error) => {
         res.status(500).json({ error: 'An error occurred while fetching student profiles' });
      }
   );

}


export function addStudent(req, res) {

   if(req.user == null){
      res.json({
         message: "unautorized access you need to login before creating student"
      })
      return
   }

   if(!req.user.isAdmin){
      res.status(401).json({
         message: "Only Admin can create students"
      })
      return
   }
   
   const newStudent = new Student({
      name: req.body.name,
      age: req.body.age,
      grade: req.body.grade
   })
   newStudent.save().then(
      () => {
         res.status(201).json({ message: 'Student added successfully' });
      }
   ).catch(
      (error) => {
         res.status(500).json({ error: 'An error occurred while adding the student' });
      }
   );
}

// using async await

export async function addStudentAsync(req, res) {
   try{
      const newStudent = new Student({
         name: req.body.name,
         age: req.body.age,
         grade: req.body.grade
      });
      await newStudent.save();
      res.status(201).json({ message: 'Student added successfully' });
   }
   catch(error){
      res.status(500).json({ error: 'An error occurred while adding the student' });
   }
}

 export async function getStudentProfileAsync(req, res){
   try{
      const getstudent = await Student.find()
      res.json(getstudent);

   }
   catch(error){
      res.status(500).json({ error: 'An error occurred while fetching student profiles' });
   }
}

export async function StudentCount(req, res){
   try{
      const count = await Student.countDocuments();
      res.json({
         studentCount: count
      })
   }
   catch(error){
      res.status(500).json({ error: 'An error occurred while counting students' });
   }
}

//using more promises 
//how to works with more promises
export function studentcount2(req, res){
   Student.find().then(
      ()=> {
      return Student.countDocuments();
   })
   .then((count)=>{
      res.json({
         studentCount: count
      })
   }).catch((error)=>{
      res.status(500).json({ error: 'An error occurred while counting students' });
   }
   )
}

export async function studentcount(req, res){
   try{
   const Student = await Student.find();
   const count = await Student.countDocuments();
   res.json({
      studentCount: count
   })
}catch(error){
   res.status(500).json({ error: 'An error occurred while counting students' });
}
}