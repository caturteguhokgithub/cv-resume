declare module "facepaint" {
  interface FacepaintOptions {
    literal?: boolean;
    overlap?: boolean;
  }

  type FacepaintFunction = (...args: any[]) => any;

  function facepaint(
    breakpoints: string[],
    options?: FacepaintOptions
  ): FacepaintFunction;

  export default facepaint;
}
