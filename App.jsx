import React from "react";
import Challenge01Hello from "./Challenge01Hello";
import Challenge02UserCard from "./Challenge02UserCard";
import Challenge03Counter from "./Challenge03Counter";
import Challenge04CounterWithReset from "./Challenge04CounterWithReset";
import Challenge05Toggle from "./Challenge05Toggle";
import Challenge06ShowHide from "./Challenge06ShowHide";
import Challenge07ItemsList from "./Challenge07ItemsList";
import Challenge08FilteredList from "./Challenge08FilteredList";
import Challenge09SearchList from "./Challenge09SearchList";
import Challenge10AddItem from "./Challenge10AddItem";
import Challenge11DeleteItem from "./Challenge11DeleteItem";
import Challenge12InlineEdit from "./Challenge12InlineEdit";
import Challenge13TodoCheckbox from "./Challenge13TodoCheckbox";
import Challenge14CharacterCounter from "./Challenge14CharacterCounter";
import Challenge15FormSubmit from "./Challenge15FormSubmit";
import Challenge16Validations from "./Challenge16Validations";
import Challenge17Select from "./Challenge17Select";
import Challenge18Tabs from "./Challenge18Tabs";
import Challenge19Modal from "./Challenge19Modal";
import Challenge20Countdown from "./Challenge20Countdown";
import Challenge21FetchData from "./Challenge21FetchData";
import Challenge22Pagination from "./Challenge22Pagination";
import Challenge23Sorting from "./Challenge23Sorting";
import Challenge24UseMemo from "./Challenge24UseMemo";
import Challenge25UseLocalStorage from "./Challenge25UseLocalStorage";

function App() {
  const challenges = [
    {
      id: 1,
      component: Challenge01Hello,
      title: "Challenge 1: Hello Component",
    },
    {
      id: 2,
      component: Challenge02UserCard,
      title: "Challenge 2: User Card (Props)",
    },
    {
      id: 3,
      component: Challenge03Counter,
      title: "Challenge 3: Counter Button",
    },
    {
      id: 4,
      component: Challenge04CounterWithReset,
      title: "Challenge 4: Counter With Reset",
    },
    { id: 5, component: Challenge05Toggle, title: "Challenge 5: Toggle State" },
    {
      id: 6,
      component: Challenge06ShowHide,
      title: "Challenge 6: Show/Hide Element",
    },
    {
      id: 7,
      component: Challenge07ItemsList,
      title: "Challenge 7: Items List (map)",
    },
    {
      id: 8,
      component: Challenge08FilteredList,
      title: "Challenge 8: Filtered List",
    },
    {
      id: 9,
      component: Challenge09SearchList,
      title: "Challenge 9: Search in List",
    },
    {
      id: 10,
      component: Challenge10AddItem,
      title: "Challenge 10: Add Item to List",
    },
    {
      id: 11,
      component: Challenge11DeleteItem,
      title: "Challenge 11: Delete Item",
    },
    {
      id: 12,
      component: Challenge12InlineEdit,
      title: "Challenge 12: Inline Edit",
    },
    {
      id: 13,
      component: Challenge13TodoCheckbox,
      title: "Challenge 13: Todo Checkbox",
    },
    {
      id: 14,
      component: Challenge14CharacterCounter,
      title: "Challenge 14: Character Counter",
    },
    {
      id: 15,
      component: Challenge15FormSubmit,
      title: "Challenge 15: Form With Submit",
    },
    {
      id: 16,
      component: Challenge16Validations,
      title: "Challenge 16: Basic Validations",
    },
    {
      id: 17,
      component: Challenge17Select,
      title: "Challenge 17: Select Component",
    },
    {
      id: 18,
      component: Challenge18Tabs,
      title: "Challenge 18: Tabs Component",
    },
    {
      id: 19,
      component: Challenge19Modal,
      title: "Challenge 19: Simple Modal",
    },
    {
      id: 20,
      component: Challenge20Countdown,
      title: "Challenge 20: Countdown Timer",
    },
    {
      id: 21,
      component: Challenge21FetchData,
      title: "Challenge 21: Fetch Data (API)",
    },
    {
      id: 22,
      component: Challenge22Pagination,
      title: "Challenge 22: Simple Pagination",
    },
    {
      id: 23,
      component: Challenge23Sorting,
      title: "Challenge 23: Sorting List",
    },
    {
      id: 24,
      component: Challenge24UseMemo,
      title: "Challenge 24: useMemo Performance",
    },
    {
      id: 25,
      component: Challenge25UseLocalStorage,
      title: "Challenge 25: useLocalStorage Hook",
    },
  ];

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>React 25 Challenges - Solutions</h1>
      <p>All challenges implemented as per requirements</p>

      {challenges.map(({ id, component: Component, title }) => (
        <div
          key={id}
          style={{
            marginBottom: "40px",
            padding: "20px",
            border: "2px solid #ddd",
            borderRadius: "8px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <h3 style={{ marginTop: 0, color: "#007bff" }}>{title}</h3>
          <div
            style={{
              backgroundColor: "white",
              padding: "15px",
              borderRadius: "4px",
            }}
          >
            <Component />
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
