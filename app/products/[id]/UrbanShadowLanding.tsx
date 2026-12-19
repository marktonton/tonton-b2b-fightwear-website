import { WorkshopEditorial } from './ProductWorkshop';
import BuyerLearningPath from '../../../components/BuyerLearningPath';
import content from '../../../data/urban-shadow-product.json';
import schema from '../../../data/urban-shadow-schema.json';
import { serializeStructuredData } from '../../../lib/structured-data';
import './dual-tone.css';
import './dazzle-vector.css';
export default function UrbanShadowLanding(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(schema)}}/><WorkshopEditorial id={content.id} html={content.html} /><BuyerLearningPath family="rashGuard"/></>;}
