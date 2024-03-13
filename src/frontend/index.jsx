import React from 'react';
import ForgeReconciler, { Inline, Stack, Heading, Button, Text, Lozenge, Tag } from '@forge/react';

const App = () => {

  const onEditHandler = () => {}

  return (
    <Stack space="space.200" alignInline="start">
      <Heading as="h3">Forge UI</Heading>
      <Inline space="space.200" alignBlock="start" alignInline="start">
        <Stack space="space.100" alignInline="start" grow="hug">
          <Tag color="purpleLight" text="Objective" />
          <Text> Our mission is to help unleash the potential of every team. </Text>
        </Stack>
        <Stack space="space.200" alignInline="start" grow="hug">
          <Tag color="blueLight" text="Major Milestones" />
          <Inline space="space.200">
            <Text>UI Kit 2</Text>
            <Lozenge appearance="inprogress">In Progress</Lozenge>
          </Inline>
          <Inline space="space.200">
            <Text>UI Kit 1</Text>
            <Lozenge appearance="success">Completed</Lozenge>
          </Inline>
        </Stack>
      </Inline>
      <Inline space="space.200">
        <Text>Updated on:</Text>
        <Lozenge>{new Date('2023/09/07').toISOString()}</Lozenge>
        <Stack
          space="space.050"
          alignBlock="end"
          alignInline="center"
          grow="hug"
        >
          <Button appearance="default" onClick={onEditHandler}>Edit</Button>
        </Stack>
      </Inline>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
