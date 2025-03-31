<h1>Project : Pet Adoption  System</h1>
<h2>Description of system</h2>
<p>เป็นระบบที่ช่วยให้ User สามารถหาบ้านใหม่ให้สัตว์เลี้ยง หรือค้นหาสัตว์เลี้ยงที่ต้องการรับเลี้ยงได้อย่างสะดวก</p>
<hr>
<h2>รายการ feature / page ของ system</h2>
<h3>User</h3>
<ul>
  <li>create account user</li>
  <li>update information of account user ( ex: name, address, ... )</li>
  <li>delete account user</li>
  <li>get all account user</li>
  <li>validate username / password of user before login to system</li>
  <li>search information of pet ( ex: search by category, breed, ... )</li>
</ul>
<h3>Pet</h3>
<ul>
  <li>favorite pet ( add / remove )</li>
  <li>show pet that available in system </li>
  <li>add pet into system for adoption by user</li>
  <li>delete information of pet by user </li>
  <li>update information of pet by user </li>
  <li>update status of pet that already adopted</li>
</ul>
<h3>Page</h3>
<ul>
  <li>login page</li>
  <li>signup page </li>
  <li>home page</li>
  <li>account of user page</li>
  <li>edit information of account user page</li>
  <li>edit information of pet page</li>
  <li>favorite pet page</li>
</ul>
<h3>Libs</h3>
<h4>app.js</h4>
<ul>
  <li>hash password</li>
  <li>compare password</li>
</ul>
<h4>api.js</h4>
<ul>
  <li>get all data</li>
  <li>get data by id</li>
  <li>create data</li>
  <li>update some data</li>
  <li>update all data</li>
  <li>delete data</li>
</ul>
<h3>Others</h3>
<ul>
  <li>router</li>
</ul>
<hr>
<h2>สมาชิก</h2>
<table>
  <colgroup>
    <col>
    <col>
  </colgroup>
  <tr>
    <th>รหัสนักศึกษา</th>
    <th>ชื่อ</th>
    <th>feature</th>
    <th>page</th>
    <th>สัดส่วนงาน</th>
  </tr>
  <tr>
    <td>66130500007</td>
    <td>Kittikan Weelmek</td>
    <td>
      <li>add pet into system for adoption by user</li>
      <li>update information of pet by user</li>
      <li>delete information of pet by user</li>
      <li>get all data</li>
      <li>deleate data</li>
      <li>router</li>
    </td>
    <td>
      <li>edit information page</li>
      <li>detail pet page</li>
    </td>
    <td>-</td>
  </tr>
  
  <tr>
    <td>66130500050</td>
    <td>Narisara Jampathong</td>
    <td>
      <li>favorite pet ( add / remove)</li>
      <li>show pet that available in system</li>
      <li>update status of pet that already adopted</li>
      <li>compare password</li>
      <li>create data</li>
    </td>
    <td>
      <li>favorite page</li>
      <li>account user page</li>
    </td>
    <td>-</td>
  </tr>

  <tr>
    <td>66130500051</td>
    <td>Naruedom Srirukkaew</td>
    <td>
      <li>validate username / password of user before login to system</li>
      <li>search information of pet</li>
      <li>get all account user</li>
      <li>hash password</li>
      <li>update some data</li>
      <li>filter species</li>
    </td>
    <td>
      <li>login page</li>
      <li>home page</li>
    </td>
    <td>-</td>
  </tr>

  <tr>
    <td>66130500060</td>
    <td>Paveepat Thaitiemsing</td>
    <td>
      <li>create account user</li>
      <li>update information of account user</li>
      <li>delete account user</li>
      <li>get data by id</li>
      <li>update all data</li>
    </td>
    <td>
      <li>sign up page</li>
      <li>edit information of account user page</li>
    </td>
    <td>-</td>
  </tr>
</table>
<hr>

<h2>รายการ task ที่จะทำในแต่ละสัปดาห์</h2>
<table>
  <colgroup>
    <col>
    <col>
  </colgroup>
  <tr>
    <th>รหัสนักศึกษา</th>
    <th>Week2</th>
    <th>Week3</th>
    <th>Week4</th>
    <th>Week5</th>
  </tr>
  <tr>
    <td>66130500007</td>
    <td>-</td>
    <td>add pet into system for adoption by user / update information of pet by user / delete information of pet by user /edit information page</td>
    <td>edit information page / deleteData , getAllData , [Update] Add/Update/Delete pets</td>
    <td>router / petDetail page</td>
  </tr>
  
  <tr>
    <td>66130500050</td>
    <td>-</td>
    <td>Add favorite page and some feature in page</td>
    <td>Continue favorite page and do show pet that available in system , create data function</td>
    <td>Add account user page / favorite pet ( add / remove)</td>
  </tr>

  <tr>
    <td>66130500051</td>
    <td>login page</td>
    <td>get all account user / validate username / password of account user before login to system / hash password ( libs ) / home page</td>
    <td>home page ( cont. ) / update some data ( libs )</td>
    <td>search information of pet / filter species </td>
  </tr>

  <tr>
    <td>66130500060</td>
    <td>Design UI</td>
    <td>add Sign up page / get data by id and update all data function</td>
    <td>edit information of account user page / create account user / clearFirstStepForm / clearSecondStepForm / clearThirdStepForm / closeForm / nextStep / prevStep </td>
    <td>update information of account user / delete account user / isFormValid / validateForm / validateEmail / togglePasswordVisibility / toggleConfirmPasswordVisibility
        / saveUser
    </td>
  </tr>
</table>
