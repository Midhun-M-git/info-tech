#include <stdio.h>

// Global variables for resource allocation matrices and other parameters
int max[100][100];   // Maximum resource needs of processes
int alloc[100][100]; // Allocated resources to processes
int need[100][100];  // Remaining resource needs (Maximum - Allocated)
int avail[100];      // Resources currently available
int n, r;            // Number of processes and resource types

// Function prototypes
void input();
void show();
void calculate();

int main() {
    printf("****** Banker's Algorithm ******\n");
    input();  // Take input for matrices
    show();   // Display input matrices
    calculate(); // Check for safe or unsafe state
    return 0;
}

// Function to take input for the matrices
void input() {
    int i, j;

    // Input number of processes and resource types
    printf("Enter the number of processes: ");
    scanf("%d", &n);
    printf("Enter the number of resource types: ");
    scanf("%d", &r);

    // Input the Maximum Resources matrix
    printf("Enter the Maximum Resources matrix:\n");
    for (i = 0; i < n; i++) {
        for (j = 0; j < r; j++) {
            scanf("%d", &max[i][j]);
        }
    }

    // Input the Allocated Resources matrix
    printf("Enter the Allocated Resources matrix:\n");
    for (i = 0; i < n; i++) {
        for (j = 0; j < r; j++) {
            scanf("%d", &alloc[i][j]);
        }
    }

    // Input the Available Resources array
    printf("Enter the Available Resources: ");
    for (j = 0; j < r; j++) {
        scanf("%d", &avail[j]);
    }
}

// Function to display the matrices
void show() {
    int i, j;

    printf("\nProcess\tAllocation\tMaximum\tAvailable\n");
    for (i = 0; i < n; i++) {
        printf("P%d\t", i + 1);

        // Display Allocated Resources
        for (j = 0; j < r; j++) {
            printf("%d ", alloc[i][j]);
        }

        printf("\t");

        // Display Maximum Resources
        for (j = 0; j < r; j++) {
            printf("%d ", max[i][j]);
        }

        // Display Available Resources (only once)
        if (i == 0) {
            printf("\t");
            for (j = 0; j < r; j++) {
                printf("%d ", avail[j]);
            }
        }

        printf("\n");
    }
}

// Function to perform the Banker's Algorithm and check for a safe state
void calculate() {
    int finish[100] = {0}; // Indicates if a process is finished (1 for yes, 0 for no)
    int safeSequence[100]; // Stores the safe sequence of processes
    int tempAvail[100];    // Temporary array to simulate resource allocation
    int i, j, k, completed = 0, safe = 1;

    // Initialize temporary available resources
    for (j = 0; j < r; j++) {
        tempAvail[j] = avail[j];
    }

    // Calculate the Needed Resources matrix
    for (i = 0; i < n; i++) {
        for (j = 0; j < r; j++) {
            need[i][j] = max[i][j] - alloc[i][j];
        }
    }

    // Check for a safe sequence
    while (completed < n) {
        int found = 0;

        for (i = 0; i < n; i++) {
            if (!finish[i]) { // If the process is not finished
                int canAllocate = 1;

                // Check if resources can be allocated to this process
                for (j = 0; j < r; j++) {
                    if (need[i][j] > tempAvail[j]) {
                        canAllocate = 0;
                        break;
                    }
                }

                if (canAllocate) {
                    // Simulate allocation of resources to this process
                    for (k = 0; k < r; k++) {
                        tempAvail[k] += alloc[i][k];
                    }
                    safeSequence[completed++] = i;
                    finish[i] = 1;
                    found = 1;
                }
            }
        }

        if (!found) { // If no process can proceed, the system is unsafe
            safe = 0;
            break;
        }
    }

    // Output the result
    if (safe) {
        printf("The system is in a safe state.\nSafe sequence: ");
        for (i = 0; i < n; i++) {
            printf("P%d ", safeSequence[i] + 1);
        }
        printf("\n");
    } else {
        printf("The system is in an unsafe state. Deadlock is possible.\n");
    }
}
