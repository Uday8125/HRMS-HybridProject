import { expect } from "@playwright/test";

export class AssertUtil {
//static assertFalse: any;


static async assertEquals(actual:string,expected:string): Promise<void>
{
  if(actual === expected)
  {
      console.log("Expected: "+ expected + "is matched with Actual :"+ actual);
  }else{
      console.log("Expected: "+ expected + "is not matched with Actual :"+ actual);
  }
}

static async assertTrue(actual : boolean) : Promise<void>
{
  expect(actual).toBe(true);
}


static async assertFalse(actual : boolean) : Promise<void>
{
  expect(actual).toBe(false);
}







}