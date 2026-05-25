from graph.rag_graph import (
    build_graph
)

graph = build_graph()

print("\nCancerBot Started Successfully\n")

while True:

    question = input("Ask Question: ")

    if question.lower() == "exit":

        print("\nGoodbye\n")

        break

    response = graph.invoke({
        "question":question
    })

    print("\n")

    print(
        response["final_answer"]
    )

    print("\n")