// Compiled C output:

int _free_count; // Global free scope indication.

// ---

struct Weapon
{
	Weapon* _next; // Next pointer.
	//int32_t _refs; // Ref count (Unused).
	
	Text* name;
	Thing* thing;
	...
};

Weapon* Weapon__root_lost; // Root of lost-list chain.
Weapon* Weapon__root_dead; // Root of dead-list chain.

List_Weapon* weapons;

void Weapon__free(Weapon* me)
{
	// NOTE: Existing destructor called here.
	
	// Free all owned members.
	Text__free(me->name);
	Thing__free(me->thing);
	...
}

void Weapon__drop(Weapon* me)
{
	// Check if we should add to lost or dead.
	if (_free_count != 0)
	{
		// Add to lost list.
		me->_next = Weapon__root_lost;
		Weapon_root_lost = me;
	}
	else
	{
		// Add to dead list and free.
		me->_next = Weapon__root_dead;
		Weapon__root_dead = me;
		Weapon__free(me);
	}
}

void Weapon__free_lost()
{
	Weapon* lost = Weapon__root_lost;        // Start at lost-list root.
	while (true) {                           // For each item:
		Weapon__free(lost);                  // - Free lost object.
		if (lost->_next != NULL) {           // - Not last item:
			lost = lost->_next;              // - - Move to next object.
		} else {                             // - Is last item:
			lost->_next = Weapon__root_dead; // - - Connect lost chain to dead.
			break;                           // - - Done with lost.
		}
	}
	
	Weapon__root_dead = Weapon__root_lost; // Extend dead to include lost chain.
	Weapon__root_lost = NULL; // Reset lost list root.
}

void example(int i)
{
	Weapon* w = List_Weapon_at(weapons, i);
	_free_count ++; // Increment free-counter (flags we are "catching" lost).
	{
		List_Weapon_clear(weapons); // Drops what `w` references.
		IO_print(w->name); // Can still use `w` here!
	}
	_free_count --; // Decrement free-counter.
	if (_free_count == 0) // Check if we're fully outside of all free scopes.
	{
		// Free lost `Weapon` objects.
		// NOTE: This is performed for *ANY TYPE* lost within the `free` scope.
		if (Weapon__root_lost) Weapon__free_lost();
	}
}