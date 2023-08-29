import React, { useState, Fragment} from 'react';
import ForgeReconciler, { 
  Heading, 
  Button, 
  Text, 
  DateLozenge, 
  StatusLozenge, 
  Tag, 
  Form, 
  TextField, 
} from '@forge/react';

const Inline = "Inline";
const Stack = "Stack";

const App = () => {

  const [editMode, setEditMode] = useState(false);
  const [objective, setObjective] = useState('Add your team\'s objective here!');

  const onEditHandler = () => {
    editMode ? setEditMode(false) : setEditMode(true);
  }

  const onFormSubmit = (data) => {
    data ? console.log(data) : console.log('no data :(');
    onEditHandler();
  }

  return (
    <>
      { editMode ?  
        <>
         <Form onSubmit={onFormSubmit}>
          <TextField name="objective" label="Project Objective" />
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
              <Inline space="space.200">
              <Text>UI Kit 2</Text>
              <StatusLozenge appearance="inprogress">In Progress</StatusLozenge>
              </Inline>
              <Inline space="space.200">
              <Text>UI Kit 1</Text>
              <StatusLozenge appearance="success">Completed</StatusLozenge>
              </Inline>
            </Stack>
          </Inline>
        </Stack>
        <Inline space="space.200">
          <Text>Updated on:</Text>
            <DateLozenge value={new Date('2023/09/07').getTime()} />
          <Stack
            space="space.050"
            alignBlock="end"
            alignInline="end"
            grow="hug"
          >
            <Button appearance='default' onClick={onEditHandler}>Edit</Button>
          </Stack> 
        </Inline>  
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
