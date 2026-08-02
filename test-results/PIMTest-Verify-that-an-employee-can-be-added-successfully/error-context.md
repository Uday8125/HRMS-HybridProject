# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: PIMTest.spec.ts >> Verify that an employee can be added successfully
- Location: PIMTest.spec.ts:16:6

# Error details

```
TypeError: _AssertUtil.AssertUtil.assertFalse is not a function
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - list [ref=e5]:
    - listitem [ref=e6]: Welcome Uday1
    - listitem [ref=e7]:
      - link "Change Password" [ref=e8] [cursor=pointer]:
        - /url: ./lib/controllers/CentralController.php?mtcode=CPW&capturemode=updatemode&id=USR001
    - listitem [ref=e9]:
      - link "Logout" [ref=e10] [cursor=pointer]:
        - /url: ./index.php?ACT=logout
  - generic [ref=e11]:
    - list:
      - listitem [ref=e12] [cursor=pointer]:
        - link "Admin" [ref=e13]:
          - /url: ./index.php?menu_no_top=eim
          - generic [ref=e14]: Admin
        - list [ref=e15]:
          - listitem [ref=e16]:
            - link "Company Info" [ref=e17]:
              - /url: "#"
              - generic [ref=e18]: Company Info
            - list [ref=e19]:
              - listitem [ref=e20]:
                - link "General" [ref=e21]:
                  - /url: index.php?uniqcode=GEN&menu_no_top=eim
                  - generic [ref=e22]: General
              - listitem [ref=e23]:
                - link "Locations" [ref=e24]:
                  - /url: index.php?uniqcode=LOC&menu_no_top=eim
                  - generic [ref=e25]: Locations
              - listitem [ref=e26]:
                - link "Company Structure" [ref=e27]:
                  - /url: index.php?uniqcode=CST&menu_no_top=eim
                  - generic [ref=e28]: Company Structure
              - listitem [ref=e29]:
                - link "Company Property" [ref=e30]:
                  - /url: index.php?uniqcode=TCP&menu_no_top=eim&pageNo=1
                  - generic [ref=e31]: Company Property
          - listitem [ref=e32]:
            - link "Job" [ref=e33]:
              - /url: "#"
              - generic [ref=e34]: Job
            - list [ref=e35]:
              - listitem [ref=e36]:
                - link "Job Titles" [ref=e37]:
                  - /url: index.php?uniqcode=JOB&menu_no_top=eim
                  - generic [ref=e38]: Job Titles
              - listitem [ref=e39]:
                - link "Job Specifications" [ref=e40]:
                  - /url: index.php?uniqcode=SPC&menu_no_top=eim
                  - generic [ref=e41]: Job Specifications
              - listitem [ref=e42]:
                - link "Pay Grades" [ref=e43]:
                  - /url: index.php?uniqcode=SGR&menu_no_top=eim
                  - generic [ref=e44]: Pay Grades
              - listitem [ref=e45]:
                - link "Employment Status" [ref=e46]:
                  - /url: index.php?uniqcode=EST&menu_no_top=eim
                  - generic [ref=e47]: Employment Status
              - listitem [ref=e48]:
                - link "EEO Job Categories" [ref=e49]:
                  - /url: index.php?uniqcode=EEC&menu_no_top=eim
                  - generic [ref=e50]: EEO Job Categories
          - listitem [ref=e51]:
            - link "Qualification" [ref=e52]:
              - /url: "#"
              - generic [ref=e53]: Qualification
            - list [ref=e54]:
              - listitem [ref=e55]:
                - link "Education" [ref=e56]:
                  - /url: index.php?uniqcode=EDU&menu_no_top=eim
                  - generic [ref=e57]: Education
              - listitem [ref=e58]:
                - link "Licenses" [ref=e59]:
                  - /url: index.php?uniqcode=LIC&menu_no_top=eim
                  - generic [ref=e60]: Licenses
          - listitem [ref=e61]:
            - link "Skills" [ref=e62]:
              - /url: "#"
              - generic [ref=e63]: Skills
            - list [ref=e64]:
              - listitem [ref=e65]:
                - link "Skills" [ref=e66]:
                  - /url: index.php?uniqcode=SKI&menu_no_top=eim
                  - generic [ref=e67]: Skills
              - listitem [ref=e68]:
                - link "Languages" [ref=e69]:
                  - /url: index.php?uniqcode=LAN&menu_no_top=eim
                  - generic [ref=e70]: Languages
          - listitem [ref=e71]:
            - link "Memberships" [ref=e72]:
              - /url: "#"
              - generic [ref=e73]: Memberships
            - list [ref=e74]:
              - listitem [ref=e75]:
                - link "Membership Types" [ref=e76]:
                  - /url: index.php?uniqcode=MEM&menu_no_top=eim
                  - generic [ref=e77]: Membership Types
              - listitem [ref=e78]:
                - link "Memberships" [ref=e79]:
                  - /url: index.php?uniqcode=MME&menu_no_top=eim
                  - generic [ref=e80]: Memberships
          - listitem [ref=e81]:
            - link "Nationality & Race" [ref=e82]:
              - /url: "#"
              - generic [ref=e83]: Nationality & Race
            - list [ref=e84]:
              - listitem [ref=e85]:
                - link "Nationality" [ref=e86]:
                  - /url: index.php?uniqcode=NAT&menu_no_top=eim
                  - generic [ref=e87]: Nationality
              - listitem [ref=e88]:
                - link "Ethnic Races" [ref=e89]:
                  - /url: index.php?uniqcode=ETH&menu_no_top=eim
                  - generic [ref=e90]: Ethnic Races
          - listitem [ref=e91]:
            - link "Users" [ref=e92]:
              - /url: "#"
              - generic [ref=e93]: Users
            - list [ref=e94]:
              - listitem [ref=e95]:
                - link "HR Admin Users" [ref=e96]:
                  - /url: index.php?uniqcode=USR&menu_no_top=eim&isAdmin=Yes
                  - generic [ref=e97]: HR Admin Users
              - listitem [ref=e98]:
                - link "ESS Users" [ref=e99]:
                  - /url: index.php?uniqcode=USR&menu_no_top=eim&isAdmin=No
                  - generic [ref=e100]: ESS Users
              - listitem [ref=e101]:
                - link "Admin User Groups" [ref=e102]:
                  - /url: index.php?uniqcode=USG&menu_no_top=eim
                  - generic [ref=e103]: Admin User Groups
          - listitem [ref=e104]:
            - link "Email Notifications" [ref=e105]:
              - /url: "#"
              - generic [ref=e106]: Email Notifications
            - list [ref=e107]:
              - listitem [ref=e108]:
                - link "Configuration" [ref=e109]:
                  - /url: index.php?uniqcode=EMX&menu_no_top=eim
                  - generic [ref=e110]: Configuration
              - listitem [ref=e111]:
                - link "Subscribe" [ref=e112]:
                  - /url: index.php?uniqcode=ENS&menu_no_top=eim
                  - generic [ref=e113]: Subscribe
          - listitem [ref=e114]:
            - link "Project Info" [ref=e115]:
              - /url: "#"
              - generic [ref=e116]: Project Info
            - list [ref=e117]:
              - listitem [ref=e118]:
                - link "Customers" [ref=e119]:
                  - /url: index.php?uniqcode=CUS&menu_no_top=eim
                  - generic [ref=e120]: Customers
              - listitem [ref=e121]:
                - link "Projects" [ref=e122]:
                  - /url: index.php?uniqcode=PRJ&menu_no_top=eim
                  - generic [ref=e123]: Projects
              - listitem [ref=e124]:
                - link "Project Activities" [ref=e125]:
                  - /url: index.php?uniqcode=PAC&menu_no_top=eim
                  - generic [ref=e126]: Project Activities
          - listitem [ref=e127]:
            - link "Data Import/Export" [ref=e128]:
              - /url: "#"
              - generic [ref=e129]: Data Import/Export
            - list [ref=e130]:
              - listitem [ref=e131]:
                - link "Define Custom Export" [ref=e132]:
                  - /url: index.php?uniqcode=CEX&menu_no_top=eim
                  - generic [ref=e133]: Define Custom Export
              - listitem [ref=e134]:
                - link "Export" [ref=e135]:
                  - /url: index.php?uniqcode=CSE&menu_no_top=eim
                  - generic [ref=e136]: Export
              - listitem [ref=e137]:
                - link "Define Custom Import" [ref=e138]:
                  - /url: index.php?uniqcode=CIM&menu_no_top=eim
                  - generic [ref=e139]: Define Custom Import
              - listitem [ref=e140]:
                - link "Import" [ref=e141]:
                  - /url: index.php?uniqcode=IMP&menu_no_top=eim
                  - generic [ref=e142]: Import
          - listitem [ref=e143]:
            - link "Custom Fields" [ref=e144]:
              - /url: index.php?uniqcode=CTM&menu_no_top=eim
              - generic [ref=e145]: Custom Fields
      - listitem [ref=e146] [cursor=pointer]:
        - link "PIM" [ref=e147]:
          - /url: ./index.php?menu_no_top=hr
          - generic [ref=e148]: PIM
        - list [ref=e149]:
          - listitem [ref=e150]:
            - link "Employee List" [ref=e151]:
              - /url: ./lib/controllers/CentralController.php?reqcode=EMP&VIEW=MAIN&sortField=0&sortOrder0=ASC
              - generic [ref=e152]: Employee List
          - listitem [ref=e153]:
            - link "Add Employee" [active] [ref=e154]:
              - /url: ./lib/controllers/CentralController.php?reqcode=EMP&capturemode=addmode
              - generic [ref=e155]: Add Employee
      - listitem [ref=e156] [cursor=pointer]:
        - link "Leave" [ref=e157]:
          - /url: ./index.php?menu_no_top=leave
          - generic [ref=e158]: Leave
        - list [ref=e159]:
          - listitem [ref=e160]:
            - link "Leave Summary" [ref=e161]:
              - /url: "#"
              - generic [ref=e162]: Leave Summary
            - list [ref=e163]:
              - listitem [ref=e164]:
                - link "Employee Leave Summary" [ref=e165]:
                  - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Leave_Select_Employee_Leave_Summary
                  - generic [ref=e166]: Employee Leave Summary
          - listitem [ref=e167]:
            - link "Define Days Off" [ref=e168]:
              - /url: "#"
              - generic [ref=e169]: Define Days Off
            - list [ref=e170]:
              - listitem [ref=e171]:
                - link "Days Off" [ref=e172]:
                  - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Holiday_Weekend_List
                  - generic [ref=e173]: Days Off
              - listitem [ref=e174]:
                - link "Specific Holidays" [ref=e175]:
                  - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Holiday_Specific_List
                  - generic [ref=e176]: Specific Holidays
          - listitem [ref=e177]:
            - link "Define Leave Types" [ref=e178]:
              - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Leave_Type_Summary
              - generic [ref=e179]: Define Leave Types
          - listitem [ref=e180]:
            - link "Assign Leave" [ref=e181]:
              - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Leave_Apply_Admin_view
              - generic [ref=e182]: Assign Leave
          - listitem [ref=e183]:
            - link "Leave List" [ref=e184]:
              - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Leave_FetchLeaveAdmin&NewQuery=1
              - generic [ref=e185]: Leave List
      - listitem [ref=e186] [cursor=pointer]:
        - link "Time" [ref=e187]:
          - /url: ./index.php?menu_no_top=time
          - generic [ref=e188]: Time
      - listitem [ref=e189] [cursor=pointer]:
        - link "Benefits" [ref=e190]:
          - /url: ./index.php?menu_no_top=benefits
          - generic [ref=e191]: Benefits
        - list [ref=e192]:
          - listitem [ref=e193]:
            - link "Health savings plan" [ref=e194]:
              - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Hsp_Summary&year=2026
              - generic [ref=e195]: Health savings plan
            - list [ref=e196]:
              - listitem [ref=e197]:
                - link "Define HSP" [ref=e198]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Define_Health_Savings_Plans
                  - generic [ref=e199]: Define HSP
              - listitem [ref=e200]:
                - link "Employee HSP Summary" [ref=e201]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Hsp_Summary&year=2026
                  - generic [ref=e202]: Employee HSP Summary
              - listitem [ref=e203]:
                - link "HSP Payments Due" [ref=e204]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=List_Hsp_Due
                  - generic [ref=e205]: HSP Payments Due
              - listitem [ref=e206]:
                - link "HSP Expenditures" [ref=e207]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Hsp_Expenditures_Select_Year_And_Employee
                  - generic [ref=e208]: HSP Expenditures
              - listitem [ref=e209]:
                - link "HSP Used" [ref=e210]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Hsp_Used_Select_Year&year=2026
                  - generic [ref=e211]: HSP Used
          - listitem [ref=e212]:
            - link "Payroll schedule" [ref=e213]:
              - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Benefits_Schedule_Select_Year
              - generic [ref=e214]: Payroll schedule
            - list [ref=e215]:
              - listitem [ref=e216]:
                - link "View Payroll Schedule" [ref=e217]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Benefits_Schedule_Select_Year
                  - generic [ref=e218]: View Payroll Schedule
              - listitem [ref=e219]:
                - link "Add Pay Period" [ref=e220]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=View_Add_Pay_Period
                  - generic [ref=e221]: Add Pay Period
      - listitem [ref=e222] [cursor=pointer]:
        - link "Recruitment" [ref=e223]:
          - /url: ./index.php?menu_no_top=recruit
          - generic [ref=e224]: Recruitment
        - list [ref=e225]:
          - listitem [ref=e226]:
            - link "Job Vacancies" [ref=e227]:
              - /url: lib/controllers/CentralController.php?recruitcode=Vacancy&action=List
              - generic [ref=e228]: Job Vacancies
          - listitem [ref=e229]:
            - link "Applicants" [ref=e230]:
              - /url: lib/controllers/CentralController.php?recruitcode=Application&action=List
              - generic [ref=e231]: Applicants
      - listitem [ref=e232] [cursor=pointer]:
        - link "Reports" [ref=e233]:
          - /url: ./index.php?menu_no_top=rep
          - generic [ref=e234]: Reports
        - list [ref=e235]:
          - listitem [ref=e236]:
            - link "View Reports" [ref=e237]:
              - /url: index.php?repcode=EMPVIEW&menu_no_top=rep
              - generic [ref=e238]: View Reports
          - listitem [ref=e239]:
            - link "Define Reports" [ref=e240]:
              - /url: index.php?repcode=EMPDEF&menu_no_top=rep
              - generic [ref=e241]: Define Reports
      - listitem [ref=e242] [cursor=pointer]:
        - link "Bug Tracker" [ref=e243]:
          - /url: ./index.php?menu_no_top=bug
          - generic [ref=e244]: Bug Tracker
      - listitem [ref=e245] [cursor=pointer]:
        - link "Help" [ref=e246]:
          - /url: "#"
          - generic [ref=e247]: Help
        - list [ref=e248]:
          - listitem [ref=e249]:
            - link "Help Contents" [ref=e250]:
              - /url: help.php
              - generic [ref=e251]: Help Contents
          - listitem [ref=e252]:
            - link "Support" [ref=e253]:
              - /url: http://www.orangehrm.com/subscribe-support.shtml
              - generic [ref=e254]: Support
          - listitem [ref=e255]:
            - link "Forum" [ref=e256]:
              - /url: http://www.orangehrm.com/forum/
              - generic [ref=e257]: Forum
          - listitem [ref=e258]:
            - link "Blog" [ref=e259]:
              - /url: http://www.orangehrm.com/blog/
              - generic [ref=e260]: Blog
  - iframe [ref=e262]:
    
  - generic [ref=e263]:
    - link "OrangeHRM" [ref=e264] [cursor=pointer]:
      - /url: http://www.orangehrm.com
    - text: ver 2.5.0.2 © OrangeHRM Inc. 2005 - 2009 All rights reserved.
```

# Test source

```ts
  91  |      AssertUtil.assertFalse(error.message);
  92  |    }
  93  |    
  94  | 
  95  | }
  96  | 
  97  | 
  98  | //==============
  99  | //clickElement
  100 | //==============
  101 | 
  102 | static async clickElement(selector:string) : Promise<void>
  103 | {
  104 |    try{
  105 |   
  106 |       await this.findElement(selector).click();
  107 |    }catch (error : any) 
  108 |    {
  109 | 
  110 |      AssertUtil.assertFalse(error.message);
  111 |    }
  112 | }
  113 | 
  114 | //=================
  115 | //getElementText
  116 | //=================
  117 | 
  118 | public static async getElementText(selector:string) : Promise<string>
  119 | {
  120 |     let text : string = "";
  121 |   try{
  122 |     
  123 |      let pageText:string | null = await this.findElement(selector).textContent(); //Welcome Uday1
  124 | 
  125 |     if(pageText!== null)
  126 |     {
  127 |        text = pageText;
  128 |     }
  129 |     
  130 |   }catch (error : any)
  131 |   {
  132 |     
  133 |    // AssertUtil.assertFalse(error.message);
  134 |   }
  135 | 
  136 |   return text;
  137 | 
  138 | }
  139 | 
  140 | 
  141 | //=================
  142 | //moveToElement
  143 | //=================
  144 | 
  145 |   static async moveToElement(selector:string): Promise<void>
  146 |   {
  147 |     try{
  148 |        await this.findElement(selector).hover();
  149 | 
  150 |     }catch (error : any)
  151 |     {
  152 |       AssertUtil.assertFalse(error.message); 
  153 |     }
  154 | 
  155 | 
  156 |   }
  157 | 
  158 | 
  159 | //=================
  160 | //Frames
  161 | //=================
  162 | 
  163 | static async switchToFrame(selector:string): Promise<FrameLocator>
  164 | {
  165 |    let frame: FrameLocator = null as any;
  166 |    try{
  167 |        frame = await this.page.frameLocator(selector);
  168 |    }catch (error:any)
  169 |    {
  170 |      AssertUtil.assertFalse(error.message); 
  171 |    }
  172 |    return frame; //await this.page.frameLocator(selector);
  173 | 
  174 | }  
  175 | 
  176 | 
  177 | static async getElementTextInFrame(pimFrame: FrameLocator,selector:string): Promise<string>
  178 | {
  179 |     let text: string="";
  180 |    try {
  181 | 
  182 |       let pageText : string | null =await this.pimFrame.locator(selector).textContent(); //PIM : Add Employee
  183 | 
  184 |       if(pageText!= null)
  185 |       {
  186 |          text  = pageText; //PIM : Add Employee 
  187 |       }
  188 | 
  189 |    }catch (error :any)
  190 |    {
> 191 |       AssertUtil.assertFalse(error.message); 
      |                  ^ TypeError: _AssertUtil.AssertUtil.assertFalse is not a function
  192 |    }
  193 | 
  194 |     return text; //PIM : Add Employee 
  195 | 
  196 | }
  197 | 
  198 | 
  199 | static async enterValueInFrame(pimFrame: FrameLocator,selector : string, value:string) : Promise<void>
  200 | {
  201 |   try{
  202 |       await pimFrame.locator(selector).fill(value);
  203 |   }catch (error: any)
  204 |   {
  205 |     AssertUtil.assertFalse(error.message); 
  206 |   }
  207 | 
  208 | }
  209 | 
  210 | 
  211 | static async clickElementInFrame(pimFrame:FrameLocator,selector:string): Promise<void>
  212 | {
  213 |    try{
  214 | 
  215 |       await this.pimFrame.locator(selector).click();
  216 |    }catch (error :any)
  217 |    {
  218 |      AssertUtil.assertFalse(error.message); 
  219 |    }
  220 | 
  221 | }
  222 | 
  223 | 
  224 | static async isChecked(pimFrame:FrameLocator,selector:string): Promise<boolean>
  225 | {
  226 |    let element :boolean =false;
  227 |   try{
  228 |    let locator : Locator = await pimFrame.locator(selector);
  229 | 
  230 |    await locator.click();
  231 | 
  232 |    element  = await locator.isChecked();
  233 | 
  234 | 
  235 | 
  236 |   }catch (error : any)
  237 |   {
  238 |    AssertUtil.assertFalse(error.message); 
  239 | 
  240 |   }
  241 |   return element; // await locator.isChecked() - true or false
  242 | 
  243 | }
  244 | 
  245 | 
  246 | static async selectDropdownValue(pimFrame :FrameLocator,selector:string,option:string): Promise<void>
  247 | {
  248 |    try{
  249 |      
  250 |      await pimFrame.locator(selector).selectOption(option); // Emp. First Name
  251 |    }catch (error : any)
  252 |    {
  253 |      AssertUtil.assertFalse(error.message); 
  254 |    }
  255 | 
  256 | }
  257 | 
  258 | 
  259 | 
  260 | //================
  261 | //Waits
  262 | //================
  263 | static async hardWait(seconds :number) : Promise<void>
  264 | {
  265 |   await this.page.waitForTimeout(seconds * 1000); 
  266 | 
  267 | }
  268 | 
  269 | 
  270 | 
  271 | 
  272 | 
  273 | 
  274 | 
  275 | 
  276 | 
  277 | 
  278 | 
  279 | 
  280 | }
  281 | 
  282 | 
  283 | 
```