import {useParams,Link} from "react-router-dom";
import servicesData from "../data/servicesData";
import "./ServiceDetails.css";


export default function ServiceDetails(){

const {id}=useParams();

const service=servicesData[id];


if(!service)
return <h2>Service Not Found</h2>


return(

<div className="service-page">


<section className="service-hero">

<h1>{service.title}</h1>

<p>{service.description}</p>

<Link to="/request-quote">
<button>
Request Quote
</button>
</Link>

</section>



<section>

<h2>About Service</h2>

<p>
{service.overview}
</p>

</section>




<section>

<h2>Features</h2>

<div className="grid">

{service.features.map((item)=>(

<div className="box">
✓ {item}
</div>

))}

</div>

</section>




<section>

<h2>Technologies</h2>

<div className="grid">

{service.technologies.map((item)=>(

<div className="box">
{item}
</div>

))}

</div>

</section>





<section>

<h2>Development Process</h2>

<div className="timeline">

{service.process.map((item,index)=>(

<div className="step">

{index+1}. {item}

</div>

))}

</div>

</section>




<section>

<h2>Pricing</h2>

<div className="grid">

{service.pricing.map((item)=>(

<div className="box">
{item}
</div>

))}

</div>

</section>





<section>

<h2>Related Projects</h2>

<div className="grid">

{service.projects.map((item)=>(

<div className="box">
{item}
</div>

))}

</div>

</section>



<div className="cta">

<h2>
Ready to start your project?
</h2>

<Link to="/request-quote">

<button>
Get Quote
</button>

</Link>

</div>


</div>

)

}