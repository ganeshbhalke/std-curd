
const cl = console.log;

const stdcontainer=document.getElementById('stdcontainer')
const stdForm=document.getElementById('stdForm')
const fname=document.getElementById('fname')
const lname=document.getElementById('lname')
const email=document.getElementById('email')
const contact=document.getElementById('contact')
const addStdBtn=document.getElementById('addStdBtn')
const updateStdBtn=document.getElementById('updateStdBtn')



let stdArr =[
{
    fname:'ganesh',
	lname:'bhalke',
	email:'ganesh75@gmail.com',
	contact:'9322917510',
	stdId:'13n75g-749b-90gn'
},
{
	fname:'vishnu',
	lname:'jirge',
	email:'vishnu39@gmail.com',
	contact:'3909756489',
	stdId:'27n39g-740b-90v0'
},
{
	fname:'kapil',
	lname:'suree',
	email:'kapil12@gmail.com',
	contact:'9234974610',
	stdId:'03k15v-939dd-34kh'
},
{
    fname: 'rohit',
    lname: 'patil',
    email: 'rohit21@gmail.com',
    contact: '9876543210',
    stdId: '45r21p-112a-88rt'
  },
  {
    fname: 'sachin',
    lname: 'kadam',
    email: 'sachin08@gmail.com',
    contact: '9123456789',
    stdId: '08s77k-663b-21sk'
  },
  {
    fname: 'omkar',
    lname: 'deshmukh',
    email: 'omkar55@gmail.com',
    contact: '9988776655',
    stdId: '55o90d-778c-11od'
  },
  {
    fname: 'pratik',
    lname: 'chavan',
    email: 'pratik44@gmail.com',
    contact: '9012345678',
    stdId: '44p23c-119d-56pc'
  },
  {
    fname: 'akshay',
    lname: 'jadhav',
    email: 'akshay99@gmail.com',
    contact: '9345678123',
    stdId: '99a11j-452e-77aj'
  },
  {
    fname: 'nikhil',
    lname: 'shinde',
    email: 'nikhil66@gmail.com',
    contact: '9567891234',
    stdId: '66n45s-882f-19ns'
  },
  {
    fname: 'rahul',
    lname: 'more',
    email: 'rahul10@gmail.com',
    contact: '9784561230',
    stdId: '10r88m-331g-42rm'
  }

]

function createTr(arr){
	let result="";
	arr.forEach((ele,i) =>{
		result +=`
		     <tr id="${ele.stdId}">
		    <td>${i+1}</td>
		    <td>${ele.fname}</td>
		    <td>${ele.lname}</td>
		    <td>${ele.email}</td>
		    <td>${ele.contact}</td>
		    <td>
			<i role="button" class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
			</td>
		    <td>
		    <i  role="button" class="fa-solid fa-trash text-danger" onclick="onRemove(this)"></i>
			</td>
		  </tr>
		`
	});
	stdcontainer.innerHTML=result
}
createTr(stdArr)

function onStdAdd(eve){
	eve.preventDefault()
	let stdobj ={
		fname: fname.value,
		lname: lname.value,
		email: email.value,
 	  contact: contact.value,
		stdId: Date.now().toString()
	}
	// cl(stdobj)
	stdForm.reset()
	stdArr.push(stdobj)
	// createTr(stdArr)
	// stdcontainer.append(tr)
	
	let tr=document.createElement('tr');
	tr.id =stdobj.stdId;
	
	tr.innerHTML=`
	        <td>${stdArr.length}</td>
		    <td>${stdobj.fname}</td>
		    <td>${stdobj.lname}</td>
		    <td>${stdobj.email}</td>
		    <td>${stdobj.contact}</td>
		    <td>
			<i role="button" class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
			</td>
		    <td>
		    <i  role="button" class="fa-solid fa-trash text-danger" onclick="onRemove(this)"></i>
			</td>
			`;
     stdcontainer.append(tr);
	 stdForm.reset()
	 
	 Swal.fire({
		 title:"Added this student successfully!!!",
		 icon:"success",
		 timer:1500
	 })
}

const onRemove=(ele) =>{
	let REMOVE_ID=ele.closest('tr').id
	// cl(REMOVE_ID)
	let conformation=confirm(`Are you sure you want to remove this std and id ${REMOVE_ID}`)
	if(conformation){
		
		let okok=stdArr.find(t => t.stdId === REMOVE_ID)
		cl(okok)
		
		stdArr.splice(okok,1)
		ele.closest('tr').remove()
		
		Swal.fire({
			title:"Thanku for Removed this Student successfully!!",
			icon:"success",
			timer:1500
		})
	}
}

let EDIT_ID="";
const onEdit=(ele)=>{
	EDIT_ID=ele.closest('tr').id
	
	let okobj=stdArr.find(t => t.stdId === EDIT_ID)
	// cl(okobj)
	
	fname.value = okobj.fname;
	lname.value = okobj.lname;
	email.value = okobj.email;
	contact.value = okobj.contact;
	
	addStdBtn.classList.add('d-none')
	updateStdBtn.classList.remove('d-none')
	
}

function onStdUpdate(){
	let STD_UPDATE={
	
		fname:fname.value,
         lname:lname.value, 
          email:email.value, 
        contact:contact.value,
		stdId:EDIT_ID
	}
	stdForm.reset()
	
	let getIndex=stdArr.findIndex(t => t.stdId === EDIT_ID) //get i no. of obj
	stdArr[getIndex] =STD_UPDATE //up the obj in arr
	
	let tr=[...document.getElementById(EDIT_ID).children];
	  tr[1].innerText=`${STD_UPDATE.fname} ${STD_UPDATE.lname}`
	  tr[2].innerText=STD_UPDATE.email;
	  tr[3].innerText=STD_UPDATE.contact;
	addStdBtn.classList.remove('d-none')
	updateStdBtn.classList.add('d-none')
	
	Swal.fire({
		title:"Update student  successfully!!",
		icon:"success",
		timer:1500
	})
	stdForm.reset()
	
}

updateStdBtn.addEventListener('click',onStdUpdate)
stdForm.addEventListener('submit',onStdAdd)
