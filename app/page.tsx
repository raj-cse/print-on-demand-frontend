import Image from "next/image";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Categories from "./_components/Categories";
import PopularProudcts from "./_components/PopularProudcts";

export default function Home() {
  return (
<div>
  
  {/*Hero*/}
<Hero/>
  {/*Category List*/}
<Categories/>
{/*Product List*/}
<PopularProudcts/>
{/*Footer*/}
</div>
  );
}
