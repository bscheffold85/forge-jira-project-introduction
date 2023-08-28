import React from 'react';
import ForgeReconciler, { Heading, Button, Text, DateLozenge, StatusLozenge, Tag } from '@forge/react';

const Inline = "Inline";
const Stack = "Stack";

const App = () => {

  const onEditHandler = () => {}

  return (
    <>
      <Stack space="space.200" alignInline="start">
        <Heading size="medium">Forge UI</Heading>
        <Inline space="space.200" alignBlock="start" alignInline="start">
          <Stack space="space.100" alignInline="start" grow="hug">
            <Tag color="purple-light">Objective</Tag>
            <Text> Our mission is to help unleash the potential of every team. </Text>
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
        <Inline space="space.200">
          <Text>Updated on:</Text>
          <DateLozenge value={new Date('2023/09/07').getTime()} />
          <Stack
          space="space.050"
          alignBlock="end"
          alignInline="center"
          grow="hug"
        >
          <Button appearance='default' onClick={onEditHandler}>Edit</Button>
        </Stack> 
        </Inline>  
      </Stack> 
    </>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
