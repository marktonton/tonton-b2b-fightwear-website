import { WorkshopEditorial } from './ProductWorkshop';
import BuyerLearningPath from '../../../components/BuyerLearningPath';
import content from '../../../data/mono-script-product.json';
import schema from '../../../data/mono-script-schema.json';
import { serializeStructuredData } from '../../../lib/structured-data';
import './dual-tone.css';
import './dazzle-vector.css';
export default function MonoScriptLanding(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(schema)}}/><WorkshopEditorial id={content.id} html={content.html} /><BuyerLearningPath family="rashGuard"/></>;}
