import hero from "./hero.js";
import whatWeDo from "./whatWeDo.js";
import howWeWork from "./howWeWork.js";
import operationalControl from "./operationalControl.js";
import products from "./products.js";
import trust from "./trust.js";
import careers from "./careers.js";
import contact from "./contact.js";

export default function homepage() {
  return [hero(), whatWeDo(), howWeWork(), operationalControl(), products(), trust(), careers(), contact()].join("");
}
