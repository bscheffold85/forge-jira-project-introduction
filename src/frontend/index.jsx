import React, { useState } from 'react';
import ForgeReconciler, { 
  Heading, 
  Button, 
  Text, 
  StatusLozenge, 
  Tag, 
  Form, 
  TextField,
  Select, 
  Option,
} from '@forge/react';

const Inline = "Inline";
const Stack = "Stack";

const App = () => {

  const [editMode, setEditMode] = useState(false);
  const [objective, setObjective] = useState('Add your team\'s objective here!');
  const [milestones, setMileStones] = useState([{name: 'Milestone 1', status: 'inprogress'}, {name: 'Milestone 2', status: 'success'}]);

  const onEditHandler = () => {
    editMode ? setEditMode(false) : setEditMode(true);
  }

  const onFormSubmit = (data) => {
    data.objective ? setObjective(data.objective) : console.log('no data :(');
    onEditHandler();
  }

  const milestoneList = milestones ? milestones.map((milestone) => 
     <Inline space="space.200">
        <Text>{milestone.name}</Text>
        <StatusLozenge appearance={milestone.status}>{milestone.status}</StatusLozenge>
      </Inline>
  ) : 'Add your milestones here!';

  const formMilestones = milestones? milestones.map((milestone) => 
    <>
      <TextField name='milestoneName' label='Milestone Name' defaultValue={milestone.name}/>
      <Select label='Milestone Status' name='milestoneStatus'>
        <Option label="New" value="new" />
        <Option defaultSelected label="In Progress" value="inprogress" />
        <Option label="Moved" value="moved" />
        <Option label="Success" value="success" />
        <Option label="Removed" value="removed" />
      </Select>
    </>
  ) : <></>

  return (
    <>
      { editMode ?  
        <>
         <Form onSubmit={onFormSubmit}>
          <TextField name='objective' label='Project Objective' defaultValue={objective}/>
          {formMilestones}
        </Form>
        </> : 
        <>
        <Stack space="space.200" alignInline="start">
          <Heading size="medium">Forge UI</Heading>
          <Inline space="space.200" alignBlock="start" alignInline="start">
            <Stack space="space.100" alignInline="start" grow="hug">
              <Tag color="purple-light">Objective</Tag>
              <Text>{objective}</Text>
            </Stack>
            <Stack space="space.200" alignInline="start" grow="hug">
              <Tag color="blue-light">Major Milestones</Tag>
              {milestoneList}
            </Stack>
          </Inline>
        </Stack>
        <Stack
          space="space.050"
          alignBlock="end"
          alignInline="end"
          grow="hug"
        >
          <Button appearance='default' onClick={onEditHandler}>Edit</Button>
        </Stack>  
        </>
      }  
    </>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
