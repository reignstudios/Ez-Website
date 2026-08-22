// Compiled C output:

struct Thing
{
	Thing* _next; // Next pointer.
	int32_t _refs; // Ref count.
	...
};

Thing* Thing__root_lost; // Root of lost-list chain.
Thing* Thing__root_dead; // Root of dead-list chain.

void Thing__free(Thing* me) { ... } // Called when "dead".
void Thing__drop(Thing* me) { ... } // Called when "dropped".