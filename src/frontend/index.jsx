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
  ButtonSet } from '@forge/react';

  import {
    Field,
    FormFooter,
    FormHeader,
    HelperMessage,
  } from '@atlaskit/form';

const Inline = "Inline";
const Stack = "Stack";

const App = () => {

  const [editMode, setEditMode] = useState(false);
  const [objective, setObjective] = useState('Add your team\'s objective here!');

  const onEditHandler = () => {
    editMode ? setEditMode(false) : setEditMode(true);
  }

  return (
    <>
      { editMode ?  
        <>
          <Form onSubmit={(data) => {console.log('form data', data);}}>
          {({ formProps, submitting }) => (
            <form {...formProps}>
              <FormHeader title="Form header" />
              <Field
              aria-required={true}
              name="project-objective"
              label="What is your project objective?"
              isRequired
              >
                <Fragment>
                  <TextField autoComplete="off" name="" label=""/>
                  <HelperMessage>Summarise in less than 20 words.</HelperMessage>
                </Fragment>
              </Field>
              <FormFooter>
                <ButtonSet
                  type="submit"
                  appearance="primary"
                  
                >
                  Submit
                </ButtonSet>
              </FormFooter>
            </form>
          )}
        </Form>
        <Button appearance='default' onClick={onEditHandler}>Done</Button>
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
