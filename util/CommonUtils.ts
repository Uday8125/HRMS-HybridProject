import { Browser, chromium, firefox, FrameLocator, Locator, Page } from "@playwright/test";

import  configData from "../config/configData.json";

import {AssertUtil} from "../util/AssertUtil";

export class CommonUtils {

    static browser: Browser;
    
    static page: Page;

    static configData = configData; //FIX: initialize config here
   static pimFrame: any;


    

//===========================================
// Browser Setup
//===========================================

    public static async startBrowser(): Promise<void> {

    try {
           this.configData = configData;
        const browserName:string = this.configData.browser.toLowerCase();//firefox

        switch (browserName) {

            case "firefox":
                this.browser = await firefox.launch({ headless: false });
                break;

            case "chromium":
                this.browser = await chromium.launch({ headless: false });
                break;

            default:
                console.log("Invalid browser name. Launching Chromium by default...");
                this.browser = await chromium.launch({ headless: false });
                break;
        }

        this.page = await this.browser.newPage();

         await this.page.goto(this.configData.url);
    } catch (error: any) {

         console.log("Failed to start browser: " + error.message);

    }   
}


//=================
//find element
//=================

static findElement(selector: string) :Locator
{
   let element: Locator = null as any;
  try{
      element  = this.page.locator(selector);
      
    
  }catch (error : any)
  {
    AssertUtil.assertFalse(error.message);
  }
  return this.page.locator(selector); 
} 





//====================
//Enter Value
//====================

static async enterValue(selector:string, value: string): Promise<void>
{
   try {
     await this.findElement(selector).fill(value);



   }catch (error: any)
   {
     AssertUtil.assertFalse(error.message);
   }
   

}


//==============
//clickElement
//==============

static async clickElement(selector:string) : Promise<void>
{
   try{
  
      await this.findElement(selector).click();
   }catch (error : any) 
   {

     AssertUtil.assertFalse(error.message);
   }
}

//=================
//getElementText
//=================

public static async getElementText(selector:string) : Promise<string>
{
    let text : string = "";
  try{
    
     let pageText:string | null = await this.findElement(selector).textContent(); //Welcome Uday1

    if(pageText!== null)
    {
       text = pageText;
    }
    
  }catch (error : any)
  {
    
   // AssertUtil.assertFalse(error.message);
  }

  return text;

}


//=================
//moveToElement
//=================

  static async moveToElement(selector:string): Promise<void>
  {
    try{
       await this.findElement(selector).hover();

    }catch (error : any)
    {
      AssertUtil.assertFalse(error.message); 
    }


  }


//=================
//Frames
//=================
/*
static async switchToFrame(selector:string): Promise<FrameLocator>
{
   let frame: FrameLocator = null as any;
   try{
       frame = await this.page.frameLocator(selector);
   }catch (error:any)
   {
     AssertUtil.assertFalse(error.message); 
   }
   return frame; //await this.page.frameLocator(selector);

}  
*/

static async switchToFrame(selector: string): Promise<FrameLocator> {
    try {
        this.pimFrame = this.page.frameLocator(selector);
        return this.pimFrame;
    } catch (error: any) {
        console.log(error.message);
        throw error;
    }
}

/*
static async getElementTextInFrame(pimFrame: FrameLocator,selector:string): Promise<string>
{
    let text: string="";
   try {

      let pageText : string | null =await this.pimFrame.locator(selector).textContent(); //PIM : Add Employee

      if(pageText!= null)
      {
         text  = pageText; //PIM : Add Employee 
      }

   }catch (error :any)
   {
      AssertUtil.assertFalse(error.message); 
   }

    return text; //PIM : Add Employee 

}
*/

static async getElementTextInFrame(
    pimFrame: FrameLocator,
    selector: string
): Promise<string> {

    let text = "";

    try {

        const pageText = await pimFrame.locator(selector).textContent();

        if (pageText) {
            text = pageText.trim();
        }

    } catch (error: any) {
        console.log(error.message);
        throw error;
    }

    return text;
}

/*
static async enterValueInFrame(pimFrame: FrameLocator,selector : string, value:string) : Promise<void>
{
  try{
      await pimFrame.locator(selector).fill(value);
  }catch (error: any)
  {
    AssertUtil.assertFalse(error.message); 
  }

}
*/

static async enterValueInFrame(
    pimFrame: FrameLocator,
    selector: string,
    value: string
): Promise<void> {

    try {

        const element = pimFrame.locator(selector);

        await element.waitFor({
            state: "visible",
            timeout: 10000
        });

        await element.fill(value);

    } catch (error: any) {

        console.log(error);

        throw error;
    }
}
/*
static async clickElementInFrame(pimFrame:FrameLocator,selector:string): Promise<void>
{
   try{

      await this.pimFrame.locator(selector).click();
   }catch (error :any)
   {
     AssertUtil.assertFalse(error.message); 
   }

}
*/

static async clickElementInFrame(
    pimFrame: FrameLocator,
    selector: string
): Promise<void> {

    try {

        await pimFrame.locator(selector).click();

    } catch (error: any) {
        console.log(error.message);
        throw error;
    }
}

static async isChecked(pimFrame:FrameLocator,selector:string): Promise<boolean>
{
   let element :boolean =false;
  try{
   let locator : Locator = await pimFrame.locator(selector);

   await locator.click();

   element  = await locator.isChecked();



  }catch (error : any)
  {
   AssertUtil.assertFalse(error.message); 

  }
  return element; // await locator.isChecked() - true or false

}


static async selectDropdownValue(pimFrame :FrameLocator,selector:string,option:string): Promise<void>
{
   try{
     
     await pimFrame.locator(selector).selectOption(option); // Emp. First Name
   }catch (error : any)
   {
     AssertUtil.assertFalse(error.message); 
   }

}



//================
//Waits
//================
static async hardWait(seconds :number) : Promise<void>
{
  await this.page.waitForTimeout(seconds * 1000); 

}












}


