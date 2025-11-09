import { useState } from "react";
import TapButton from "./components/TapButton";
import { EXAMPLES } from './data';
import Section from "./components/Section";
import Tabs from "./components/Tabs";

export default function Examples() {
    const [selectedTopic, setSelectedTopic] = useState()
    let tabcontent = 'Please click a button';
    function handleSelect(selectedButton) {
        setSelectedTopic(selectedButton)
        console.log(selectedTopic)
    }

    return (
        <Section title="Examples" id="examples">
            <Tabs
            buttons={<><TapButton isSelected={selectedTopic === 'components'} onClick={() => handleSelect('components')}>Components</TapButton>
                <TapButton isSelected={selectedTopic === 'jsx'} onClick={() => handleSelect('jsx')}>JSX</TapButton>
                <TapButton isSelected={selectedTopic === 'props'} onClick={() => handleSelect('props')}>Props</TapButton>
                <TapButton isSelected={selectedTopic === 'state'} onClick={() => handleSelect('state')}>State</TapButton></>} >
                {!selectedTopic && <p>Please Select a Topic.</p>}
                {selectedTopic && (<div id="tab-content"> <h3>{EXAMPLES[selectedTopic].title}</h3>
                    <p>{EXAMPLES[selectedTopic].description}</p>
                    <pre>
                        <code>
                            {EXAMPLES[selectedTopic].code}
                        </code>
                    </pre>
                </div>)}</Tabs>
           
        </Section>
    )
}