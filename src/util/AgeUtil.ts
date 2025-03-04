import { AgeGroupKey } from "../models/vote/IAgeGroup";

//////////
export default class AgeUtil {

  static readonly LocalDevIp = `192.168.1.104`;

  //////////


  static getAgeGroup(birthYear: number): string {
    const currentYear = new Date().getFullYear();
    if (birthYear) {
      const age = currentYear - birthYear;
      if (age < 20) {
        return AgeGroupKey.g10;
      }
      else if (age >= 20 && age < 30) {
        return AgeGroupKey.g20;
      }
      else if (age >= 30 && age < 40) {
        return AgeGroupKey.g30;
      }
      else if (age >= 40 && age < 50) {
        return AgeGroupKey.g40;
      }
      else if (age >= 50 && age < 60) {
        return AgeGroupKey.g50;
      }
      else if (age >= 60 && age < 70) {
        return AgeGroupKey.g60;
      }
      return AgeGroupKey.g70;
    }
  }
  //////////
} // end of class
