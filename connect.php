<?php
$conn= mysqli_connect('localhost','root','','resturant');

if($conn != false){
     echo 'Connected successfully!';
    // header('project.php');
} 

else{
    echo 'Connection failed';
}

if($_SERVER['REQUEST_METHOD']=='POST'){
    $fname = $_POST['fname'];
    $email = $_POST['Email'];
    $pass = $_POST['password'];

    echo 'Inserted successfully!';
    $query = "INSERT INTO `costumer` (`fname`, `Email`, `password`) VALUES ('$fname', '$email', '$pass');";
    mysqli_query($conn,$query);

}
