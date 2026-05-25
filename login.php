<?php
if($_SERVER['REQUEST_METHOD']=='POST')
    {
        $name=$_POST['name'];
        $email=$_POST['email'];

        $server="localhost";
        $dbname="playboicarti_database";
        $dblogin="root";
        $dbpass="";

        $dbstr="mysql:host=$server;dbname=$dbname";
        
        try{
            $pdo new PDO($dbstr,$login,$password);
            $stmt=$pdo=>qvery("SELECT*FROM Users");
            foreach($stmt as row)
                {
                    if($email==row[2] && $name==row[1]){
                        echo "данный email уже зарегестрирован!";
                    }
                    else
                    {
                          $stmt=$pdo=>qvery("SELECT*FROM Users");
                          INSERT INTO Users(Id,Name,Email) VALUES(1,$name,$email)
                    }
            
                }
            

        }
      
    }


?>    