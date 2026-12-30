import { selector, state, store } from "@askrjs/askr";
import { createIsland } from "@askrjs/askr/boot";
import { For } from "@askrjs/askr/control";

interface Row {
  id: number;
  label: string;
}

const adjectives = [
  "pretty",
  "large",
  "big",
  "small",
  "tall",
  "short",
  "long",
  "handsome",
  "plain",
  "quaint",
  "clean",
  "elegant",
  "easy",
  "angry",
  "crazy",
  "helpful",
  "mushy",
  "odd",
  "unsightly",
  "adorable",
  "important",
  "inexpensive",
  "cheap",
  "expensive",
  "fancy",
];
const colors = [
  "red",
  "yellow",
  "blue",
  "green",
  "pink",
  "brown",
  "purple",
  "brown",
  "white",
  "black",
  "orange",
];
const nouns = [
  "table",
  "chair",
  "house",
  "bbq",
  "desk",
  "car",
  "pony",
  "cookie",
  "sandwich",
  "burger",
  "pizza",
  "mouse",
  "keyboard",
];

const random = (max: number) => Math.round(Math.random() * 1000) % max;
let nextId = 1;

function buildData(count: number): Row[] {
  const data = new Array<Row>(count);
  for (let index = 0; index < count; index += 1) {
    data[index] = {
      id: nextId++,
      label: `${adjectives[random(adjectives.length)]} ${colors[random(colors.length)]} ${nouns[random(nouns.length)]}`,
    };
  }
  return data;
}

function Button(props: { id: string; label: string; onClick: () => void }) {
  return (
    <div class="col-sm-6 smallpad">
      <button
        id={props.id}
        class="btn btn-primary btn-block"
        type="button"
        onClick={props.onClick}
      >
        {props.label}
      </button>
    </div>
  );
}

function App() {
  const rows = state<Row[]>([]);
  const labels = store<Record<number, string>>({});
  const selected = state<number | null>(null);
  const isSelected = selector(selected);

  const run = () => {
    rows.set(buildData(1_000));
    selected.set(null);
  };
  const runLots = () => {
    rows.set(buildData(10_000));
    selected.set(null);
  };
  const add = () => {
    rows.set((current) => current.concat(buildData(1_000)));
  };
  const update = () => {
    const current = rows();
    for (let index = 0; index < current.length; index += 10) {
      const row = current[index];
      labels[row.id] = `${labels[row.id] ?? row.label} !!!`;
    }
  };
  const clear = () => {
    rows.set([]);
    selected.set(null);
  };
  const swapRows = () =>
    rows.set((current) => {
      if (current.length <= 998) return current;
      const next = current.slice();
      [next[1], next[998]] = [next[998], next[1]];
      return next;
    });
  const select = (id: number) => selected.set(id);
  const remove = (id: number) => {
    rows.set((current) => current.filter((row) => row.id !== id));
    selected.set((current) => (current === id ? null : current));
  };

  return (
    <div class="container">
      <div class="jumbotron">
        <div class="row">
          <div class="col-md-6">
            <h1>Askr keyed</h1>
          </div>
          <div class="col-md-6">
            <div class="row">
              <Button id="run" label="Create 1,000 rows" onClick={run} />
              <Button id="runlots" label="Create 10,000 rows" onClick={runLots} />
              <Button id="add" label="Append 1,000 rows" onClick={add} />
              <Button id="update" label="Update every 10th row" onClick={update} />
              <Button id="clear" label="Clear" onClick={clear} />
              <Button id="swaprows" label="Swap Rows" onClick={swapRows} />
            </div>
          </div>
        </div>
      </div>
      <table class="table table-hover table-striped test-data">
        <tbody>
          <For each={rows} by={(row) => row.id}>
            {(row) => (
              <tr class={() => (isSelected(row.id) ? "danger" : "")}>
                <td class="col-md-1">{row.id}</td>
                <td class="col-md-4">
                  <a onClick={() => select(row.id)}>
                    {() => labels[row.id] ?? row.label}
                  </a>
                </td>
                <td class="col-md-1">
                  <a onClick={() => remove(row.id)}>
                    <span class="glyphicon glyphicon-remove" aria-hidden="true" />
                  </a>
                </td>
                <td class="col-md-6" />
              </tr>
            )}
          </For>
        </tbody>
      </table>
      <span class="preloadicon glyphicon glyphicon-remove" aria-hidden="true" />
    </div>
  );
}

const root = document.getElementById("main");
if (!root) throw new Error("Missing benchmark root");
createIsland({ root, component: App });
