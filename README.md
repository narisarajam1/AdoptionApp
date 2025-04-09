<h1 align="center">Project : Pet Adoption  System</h1>
<h2>Description of system</h2>
<p>เป็นระบบที่ช่วยให้ User สามารถหาบ้านใหม่ให้สัตว์เลี้ยง หรือค้นหาสัตว์เลี้ยงที่ต้องการรับเลี้ยงได้อย่างสะดวก</p>
<hr>
  <h3>การใช้งานแอพลิเคชั่น</h3>
  <a href="https://github.com/user-attachments/files/19655304/Pet.Adoption.Web.pdf">คู่มือการใช้งานแอพลิเคชั่น</a><hr>
  <h3>ตัวอย่างข้อมูลเพื่อทดลองโปรแกรม</h3>
  <h6>[name: jane_smith , password: 12345678]</h6>
  <h6>[name: PAVEEPAT , password: paveepat123]</h6>
  <hr>
<h2>แผนภาพ Components</h2>
<a href="https://shorturl.at/G7989">📌Components Diagram ( แบบละเอียด) </a>
<hr>

![Pet Adoption (1)](https://github.com/user-attachments/assets/9c1f7ddf-67c3-47bf-870a-d61378552eea)
<hr>
<h2>รายการ feature & page ของ system</h2>
<h3>Components</h3>
<ul>
  <li><b>
    Signup</b>
    <ul>
      <li>fetchUserData ดึงข้อมูลผู้ใช้จาก backend</li>
      <li>isFormValid ตรวจสอบว่าข้อมูลในฟอร์มทั้งหมดถูกต้องหรือไม่</li>
      <li>validateForm ตรวจสอบค่าที่กรอกในฟอร์มตามเงื่อนไขที่กำหนด</li>
      <li>validateEmail ตรวจสอบว่าอีเมล @ หรือไม่</li>
      <li>clearFirstStepForm ล้างค่าที่กรอกในฟอร์มขั้นตอนที่ 1</li>
      <li>clearSecondStepForm ล้างค่าที่กรอกในฟอร์มขั้นตอนที่ 2</li>
      <li>clearThirdStepForm ล้างค่าที่กรอกในฟอร์มขั้นตอนที่ 3</li>
      <li>nextStep ไปฟอร์มถัดไป</li>
      <li>prevStep กลับไปฟอร์มก่อนหน้า</li>
      <li>togglePasswordVisibility แสดงหรือซ่อนรหัสผ่าน</li>
      <li>toggleConfirmPasswordVisibility แสดงหรือซ่อนการยืนยันรหัสผ่าน</li>
      <li>checkUsernameExists เช็คชื่อผู้ใช้ว่ามีอยู่ในระบบแล้วหรือไม่</li>
    </ul>
  </li>
  <li><b>
    Login</b>
    <ul>
      <li>ลงทะเบียน user</li>
      <li>เช็ค username , password ด้วย validateUser จาก Service</li>
    </ul>
  </li>
  <li><b>
    Header</b>
    <ul>
      <li>แสดง navbar ที่นำไปสู่หน้า Home , Pet , Account</li>
    </ul>
  </li>
  <li><b>
    Home</b>
    <ul>
      <li>search ค้นหาข้อมูลสัตว์ต่างๆตามข้อมูลที่แสดงข้างหน้า</li>
      <li>filterSpecies ค้นหาข้อมูลสัตว์โดยแบ่งตามประเภท</li>
      <li>handleAdoptPet แสดงสถานะการรับเลี้ยง</li>
      <li>handleToggleFavoritePet แสดงสถานะการกดถูกใจ</li>
    </ul>
  </li>
  <li><b>
    AccountDetail</b>
    <ul>
      <li>การ Sign out ออกจากระบบ</li>
      <li>การแก้ไขข้อมูล user</li>
      <li>การลบบัญชีผู้ใช้ด้วย deleteAccount ที่เรียกจาก Service</li>
    </ul>
  </li>
  <li><b>
    AddEditPet</b>
    <ul>
      <li>เพิ่มและแก้ไขข้อมูลสัตว์เลี้ยงด้วย addEditPet จาก</li>
      <li>ล้างค่าข้อมูลที่กรอกทั้งหมดด้วย resetForm</li>
      <li>เช็ค method ว่าเป็นเป็นการเพิ่มหรือแก้ไขข้อมูลด้วย isEditingPet</li>
    </ul>
  </li>
  <li><b>
    PetDetail</b>
    <ul>
      <li>แสดงข้อมูลของสัตว์ตัวที่เลือกดู</li>
      <li>ลบข้อมูลของสัตว์ตัวที่เลือกดู(เฉพาะสัตว์ที่ user เป็นเจ้าของ)ด้วย deletePet จาก Service</li>
    </ul>
  </li>
  <li><b>
    PetList</b>
    <ul>
      <li>แสดงข้อมูลเบื้องต้นของสัตว์ต่างๆ</li>
      <li>สถานะการรับเลี้ยงของสัตว์</li>
      <li>แสดงการให้เลือกกดถูกใจ</li>
    </ul>
  </li>
  <li><b>
    PetOwned</b>
    <ul>
      <li>แสดงรายการสัตว์เลี้ยงที่ user หาคนรับเลี้ยงให้</li>
      <li>แสดงรายการสัตว์ที่ user ทำการรับเลี้ยงด้วย handleAdoptPet</li>
      <li>แสดงรายการสัตว์ที่ user ได้กดถูกใจด้วย handleToggleFavoritePet</li>
    </ul>
  </li>
  <li><b>
    Service</b>
    <ul>
      <li>getAllUser แสดง user ทั้งหมดในระบบ</li>
      <li>getUser แสดง user บางส่วนในระบบ</li>
      <li>validateUser เช็คข้อมูล user ที่มีในระบบ</li>
      <li>deleteAccount ลบบัญชีผู้ใช้</li>
      <li>saveUser สร้างบัญชีผู้ใช้</li>
      <li>updateUser แก้ไขข้อมูลบัญชีผู้ใช้</li>
      <li>getAllPet แสดง pet ทั้งหมดในระบบ</li>
      <li>getAllPetOfUser แสดง pet ทั้งหมดของผู้ใช้คนนั้นๆ</li>
      <li>deletePet ลบ pet</li>
      <li>addEditPet เพิ่ม/แก้ไขข้อมูล pet</li>
      <li>adoptPet pet ที่มีการรับเลี้ยง</li>
      <li>toggleFavorite สถานะกดถูกใจ pet</li>
      <li>addFavoritePet เพิ่มการกดถูกใจ pet นั้นๆ</li>
      <li>removeFavoritePet ลบการกดถูกใจ pet นั้นๆ</li>
    </ul>
  </li>
</ul><hr>
<h3>แหล่งข้อมูลอ้างอิงหรือเป็นแรงบันดาลใจในการพัฒนาแอปพลิเคชัน ให้ระบุให้ชัดเจนว่าแต่ละแหล่งอ้างอิงใช้ตรงส่วนใดของแอปพลิเคชัน </h3>

### 1. เว็บที่มีแนวคิดคล้ายกัน
- RightBaan :  เว็บโดยคณะสัตวแพทยศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย เป็นสื่อกลางในการรวบรวมข้อมูลสัตว์จรจัดจากสถานพักพิงต่าง ๆ  เพื่อช่วยหาบ้านใหม่ให้กับสุนัขและแมวที่ไม่มีเจ้าของ
- Pet Backer : แอปพลิเคชันที่เชื่อมต่อเจ้าของสัตว์เลี้ยงกับผู้ดูแลสัตว์เลี้ยงและบริการต่าง ๆ ทำให้เจ้าของสัตว์เลี้ยงสามารถค้นหาบริการ ดูแลสัตว์ที่น่าเชื่อถือได้เมื่อต้องการ
- กลุ่ม Facebook "หาบ้านให้หมาแมวและสัตว์เลี้ยง(ห้ามซื้อขาย)" : กลุ่มสำหรับประกาศหาบ้านหรือรับอุปการะสัตว์เลี้ยง<br> โดยเน้นการให้และรับอุปการะเท่านั้น ไม่อนุญาตให้มีการซื้อขาย

#### 🛠 การนำไปใช้ในแอป:
- adoptPet - รับเลี้ยงสัตว์เลี้ยงตัวนั้น ๆ 
- addFavoritePet - เพิ่มรายการสัตว์เลี้ยงที่ชอบ
- removeFavoritePet - ลบสัตว์เลี้ยงออกจากรายการที่ชอบ
- addEditPet(รับ 2 พารามิเตอร์) - เพื่อสร้างสัตว์เลี้ยงตัวใหม่ให้คนอื่นมารับเลี้ยง ,<br>
  ถ้ามีข้อมูลสัตว์เลี้ยงอยู่แล้วให้ไปที่ edit ข้อมูลสัตว์เลี้ยงที่ user ต้องการหาบ้านใหม่ให้

---

### 2. หลักการออกแบบ UX/UI / Gamification
- Simple & Intuitive – ใช้งานง่าย ไม่ซับซ้อน ผู้ใช้ทุกเพศทุกวัยเข้าใจได้ทันที
- Accessible & Quick Navigation – เข้าถึงได้เร็ว ค้นหาสะดวก 
- Emotional Design – ออกแบบด้วยความเข้าใจในความรักที่ผู้ใช้มีต่อสัตว์เลี้ยง

#### 🛠 การนำไปใช้ในแอป:
- Web System นี้ยังไม่ได้รองรับ Gamification

---

### 3. หลักการพัฒนา Web 
- Component-based & Reusable 
- Reactive Data + CRUD Logic ชัดเจน
- Routing & State จัดการดี

#### 🛠 การนำไปใช้ในแอป:
- ช่องค้นหา/กรองสัตว์เลี้ยงเฉพาะตามค่าที่ค้นหา search()
- เพิ่ม createData() / แก้ไข updateSomeData() / ลบสัตว์เลี้ยงได้ deleteData()
- ดึงข้อมูลทั้งหมดของสัตว์เลี้ยงจากฐานข้อมูล getAllPet()

---

### 4. การออกแบบระบบสี และ UI
- เลือกใช้สีโทนอ่อน เช่น สีชมพู สีครีมและสีขาว เพื่อให้หน้า UI ดูสะอาดตา
- สีโทนอ่อนให้ความรู้สึกอบอุ่น เป็นมิตรและปลอดภัย

#### 🛠 การนำไปใช้ในแอป:
- การใช้ CSS Variables หรือ TailwindCSS
<hr>


https://github.com/user-attachments/assets/f59c94fc-7147-4b8f-b0a8-ea9f5bac8dd0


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
      <li>delete data</li>
      <li>router</li>
    </td>
    <td>
      <li>edit information page</li>
      <li>detail pet page</li>
    </td>
    <td>21%</td>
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
    <td>21%</td>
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
    <td>37%</td>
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
      <li>unhashPassword</li>
      <li>fetchUserData</li>
      <li>check user form method</li>
      <li>clear user input</li>
      <li>show&hide password</li>
      <li>check duplicate username</li>
    </td>
    <td>
      <li>sign up page</li>
      <li>edit information of account user page</li>
    </td>
    <td>21%</td>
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
    <td>Add account user page / favorite pet ( add / remove) / update status of pet that already adopted / map account user from AccountDetail page to the same user when login</td>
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


