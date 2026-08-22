void Weapon__free_temp(Weapon* root_temp)
{
	// Free temp `Thing` objects.
	Weapon* temp = root_temp;               // Start at temp-list root.
	while (temp) {                          // For each item:
		Thing__free(temp);                  // - Free temp object.
		if (temp->_next != NULL) {          // - Not last item:
			temp = temp->_next;             // - - Move to next object.
		} else {                            // - At last item:
			temp->_next = Thing__root_dead; // - - Connect temp chain to dead.
			break;                          // - - Done with temp-list.
		}
	}
	Thing__root_dead = root_temp; // Extend dead to include temp chain.
}

void example()
{
	Thing* Thing__root_temp; // Stack's freelist root for `Thing` types.
	
	Thing* a = Thing(); // Allocate a temporary heap object.
	Thing* b = Thing(); // Allocate another temporary.
	Thing* c = Thing(); // Allocate another temporary.
	
	Thing* x = Thing(); // Allocate an owned heap object.
	
	// Add temporary objects to stack freelist.
	// NOTE: We do NOT add any owned (out) variables here like `x`.
	// NOTE: No need to set `a`'s `_next` as it's initilized to NULL.
	b->_next = a;
	c->_next = b;
	Thing__root_temp = c;
	
	for (int32_t i = 0; i < n; ++i)
	{
		if (some_condition)
		{
			Thing* t = Thing(); // Unpredicatable tempoaries in loops work just fine, because..
			
			// .. we simply add nested temproraries to the function's temp-list.
			t->_next = Thing__root_temp;
			Thing__root_temp = t;
			
			...
		}
	}
	
	... // NOTE: Owned local `x` MUST be handled here.
	
	// NOTE: All temporary heap objects are cleaned up here!
	// NOTE: Cleanup is performed for *ANY TYPE* used as temporary within this scope.
	if (Thing__root_temp) Weapon__free_temp(Thing__root_temp);
}