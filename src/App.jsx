import "./App.css";
import ClickOutsideDropdown from "./components/projects/2.OutSideClick";
import Counter from "./components/projects/Counter";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <header className="border-b py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold">
            30 React Machine Coding Projects
          </h1>
        </div>
      </header>
      <main>
        {/* <Counter /> */}
        <ClickOutsideDropdown />
        {/* <InlineEditableInput /> */}
        {/* <TempConverter /> */}
        {/* <OtpInput /> */}
        {/* <FormValidation /> */}
        {/* <FlipCardOnlyUsingCss /> */}
        {/* <CustomKeyboardTab /> */}
        {/* <FlatArray /> */}
        {/* <FlattenObjectInspector /> */}
        {/* <KeyboardModal /> */}
        {/* <DeepClone /> */}
        {/* <ProductProvider>
          <ProductList />
        </ProductProvider> */}
        {/* <KanbanBoard /> */}
        {/* <StringCompression /> */}
        {/* <DebounceSearchWithApiCall /> */}
        {/* <MultiStepForm /> */}
        {/* <CustomPromiseAll /> */}
        {/* <TodoList /> */}
        {/* <SequentialProgressBar /> */}

        {/* <PasswordStrengthCheck /> */}
        {/* <GroupByUtility /> */}
        {/* <ResizablePanel /> */}
        {/* <HorizontalScrollMenu /> */}
        {/* <SearchInNestedStructure /> */}
        {/* <JsonDiffViewer /> */}
        {/* <DynamicForm /> */}
        {/* <FileExplorer /> */}
        {/* <StickySidebar /> */}
      </main>
    </div>
  );
}

export default App;